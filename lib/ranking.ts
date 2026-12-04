import { analyzeFit } from "./analysis";
import type { Job, Workspace } from "./models";

export type RankingMode = "profile" | "history";

export const historySettings = {
  priorSuccesses: 1,
  priorOutcomes: 2,
  maximumWeight: 0.3,
  confidenceOffset: 5,
  minimumLevelOutcomes: 5,
};

function roleGroup(job: Job) {
  const title = job.title.toLowerCase();
  const family = /\b(marketing|content strategist|growth marketer)\b/.test(title) ? "Marketing"
    : /\b(operations|ops)\b/.test(title) ? "Operations"
    : /\b(ux research|ux researcher|user research|user researcher)\b/.test(title) ? "UX research"
    : /\bhealthcare data\b/.test(title) ? "Healthcare analytics"
    : /\b(analytics|analyst|data scientist)\b/.test(title) ? "Analytics"
    : null;
  const level = /\b(senior|sr|lead|staff|principal)\b/.test(title) ? "senior"
    : /\b(associate|junior|jr|entry.level|intern)\b/.test(title) ? "early career"
    : null;
  return { family, level };
}

export function relevantHistory(workspace: Workspace, job: Job, settings = historySettings) {
  const { family, level } = roleGroup(job);
  const jobs = new Map(workspace.jobs.map((entry) => [entry.id, entry]));
  let known = 0, successful = 0, levelKnown = 0, levelSuccessful = 0;
  if (family) for (const application of workspace.applications) {
    const relatedJob = jobs.get(application.jobId);
    if (!relatedJob || relatedJob.id === job.id) continue;
    if (application.status === "Applied" || application.status === "Saved") continue;
    const success = application.reachedInterview || application.status === "Interviewing" || application.status === "Offer";
    if (!success && application.status !== "Rejected") continue;
    const related = roleGroup(relatedJob);
    if (related.family !== family) continue;
    known++;
    if (success) successful++;
    if (level && level === related.level) {
      levelKnown++;
      if (success) levelSuccessful++;
    }
  }
  if (level && levelKnown >= settings.minimumLevelOutcomes) {
    return { group: `${family} · ${level}`, known: levelKnown, successful: levelSuccessful };
  }
  return { group: family, known, successful };
}

export function rankJobs(workspace: Workspace, mode: RankingMode, settings = historySettings) {
  const entries = workspace.jobs.filter((job) => !job.archived).map((job) => {
    const fit = analyzeFit(workspace.profile, job);
    const history = relevantHistory(workspace, job, settings);
    const signal = 100 * (history.successful + settings.priorSuccesses) / (history.known + settings.priorOutcomes);
    const weight = mode === "history" && fit.score !== null
      ? settings.maximumWeight * history.known / (history.known + settings.confidenceOffset)
      : 0;
    const score = fit.score === null ? null : (1 - weight) * fit.score + weight * signal;
    return { job, fit, history, signal, weight, score };
  });
  const byScore = (a: number | null, b: number | null) => (b ?? -1) - (a ?? -1);
  const tieBreak = (a: typeof entries[number], b: typeof entries[number]) =>
    a.fit.requirements.gaps.length - b.fit.requirements.gaps.length
    || (a.job.id < b.job.id ? -1 : Number(a.job.id > b.job.id));
  const profileOrder = [...entries].sort((a, b) => byScore(a.fit.score, b.fit.score) || tieBreak(a, b));
  const positions = new Map(profileOrder.map(({ job }, index) => [job.id, index + 1]));
  return entries.sort((a, b) => byScore(a.score, b.score) || byScore(a.fit.score, b.fit.score) || tieBreak(a, b))
    .map((entry, index) => ({ ...entry, position: index + 1, profilePosition: positions.get(entry.job.id)! }));
}

export function rankingExplanation(entry: ReturnType<typeof rankJobs>[number], mode: RankingMode) {
  if (entry.score === null) return "Add qualifications to calculate a ranking score.";
  if (mode === "profile") return "This order uses your profile fit and favors fewer required gaps when scores are tied.";
  const { group, known, successful } = entry.history;
  const movement = entry.position === entry.profilePosition ? `Stays at #${entry.position}`
    : `Moves ${entry.position < entry.profilePosition ? "up" : "down"} from #${entry.profilePosition} to #${entry.position}`;
  const change = entry.score - (entry.fit.score ?? 0);
  const adjustment = Math.abs(change) < 0.005 ? "0.00" : `${change > 0 ? "+" : ""}${change.toFixed(2)}`;
  return known
    ? `${movement} in the full catalog. ${group} history reached an interview or offer in ${successful} of ${known} known outcomes. Its smoothed signal is ${entry.signal.toFixed(1)}/100 and carries ${(entry.weight * 100).toFixed(1)}% weight (${adjustment} points).`
    : `${movement} in the full catalog. This role uses profile fit because it has no comparable known outcomes. Other roles can move around it.`;
}

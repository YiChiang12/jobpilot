import { isStepStatus } from "./ai";
import { analyzeFit, followupDue } from "./analysis";
import type { Application, Job, Workspace } from "./models";
import { rankJobs, relevantHistory, type RankingMode } from "./ranking";

export interface NextStep {
  type: "learn" | "followup" | "prepare";
  label: string;
  detail: string;
}

export function getNextSteps(workspace: Workspace, job: Job, application: Application, now = Date.now()): NextStep[] {
  const rules = ruleBasedSteps(workspace, job, application, now);
  const ai = workspace.analyses?.[job.id]?.nextSteps;
  if (!ai || !isStepStatus(application.status) || !ai[application.status].length) return rules;
  // AI steps are specific to the role. A follow-up that is due still comes first.
  return [...rules.filter((step) => step.type === "followup"), ...ai[application.status]];
}

function ruleBasedSteps(workspace: Workspace, job: Job, application: Application, now: number): NextStep[] {
  const fit = analyzeFit(workspace.profile, job);
  const history = relevantHistory(workspace, job);
  const required = fit.requirements.gaps.slice(0, 2).join(" and ");
  const preferred = fit.preferences.gaps.slice(0, 2).join(" and ");
  const matches = fit.matched.slice(0, 2).join(" and ");
  const evidence = matches ? `Prepare an example that demonstrates ${matches}.` : "Identify an example you can connect to the job description.";
  const gap = required
    ? `Review the required qualifications for ${required} and identify related experience.`
    : preferred ? `Consider whether you can demonstrate the preferred skills in ${preferred}.`
      : fit.other.gaps.length ? `Clarify how the role uses ${fit.other.gaps[0]}.` : evidence;
  const historyNote = history.known
    ? ` In ${history.group} roles, ${history.successful} of ${history.known} comparable outcomes reached an interview or offer.`
    : "";

  switch (application.status) {
    case "Saved":
      return [{ type: "learn", label: fit.score === null ? "Check the listing for qualifications" : "Review qualifications before applying", detail: fit.score === null ? "Add any listed requirements so you can compare them with your profile." : gap + historyNote }];
    case "Applied":
      return [followupDue(application, now)
        ? { type: "followup", label: "Consider a follow-up", detail: "At least seven days have passed since you marked this role Applied. Check the original application channel for an update." }
        : { type: "prepare", label: "Plan your follow-up", detail: `Set a reminder for a week after applying. ${evidence}` }];
    case "Interviewing":
      return [
        { type: "prepare", label: matches ? `Prepare examples for ${matches}` : "Prepare an interview example", detail: evidence + historyNote },
        ...(required || preferred ? [{ type: "learn" as const, label: required ? "Prepare for required gaps" : "Review preferred skills", detail: gap }] : []),
      ];
    case "Offer":
      return [{ type: "prepare", label: "Review offer terms", detail: `Compare ${job.company}’s written terms with your priorities and record the response deadline in your notes.` }];
    case "Rejected":
      return [{ type: "learn", label: "Capture what you learned", detail: `Your recorded outcome informs ranking for similar roles. ${gap}${historyNote}` }];
    case "Closed":
      return [{ type: "prepare", label: "Keep notes for future applications", detail: "Record why the opportunity closed and any lessons worth revisiting." }];
  }
}

export interface Recommendation {
  title: string;
  detail: string;
  label: string;
  destination: "tracker" | "jobs" | "profile";
  jobId?: string;
}

export function recommend(workspace: Workspace, mode: RankingMode, now = Date.now()): Recommendation {
  const { applications, jobs, profile } = workspace;
  const active = applications.flatMap((application) => {
    const job = jobs.find(({ id }) => id === application.jobId);
    return job ? [{ application, job }] : [];
  }).sort((a, b) => b.application.updatedAt.localeCompare(a.application.updatedAt) || a.job.id.localeCompare(b.job.id));
  const next = active.find(({ application }) => application.status === "Offer")
    ?? active.find(({ application }) => application.status === "Interviewing")
    ?? [...active].reverse().find(({ application }) => followupDue(application, now));
  if (next) {
    const step = getNextSteps(workspace, next.job, next.application, now)[0];
    return { title: `${step.label} · ${next.job.company}`, detail: step.detail, label: "Open application", destination: "tracker", jobId: next.job.id };
  }
  if (!profile.skills.length) return { title: "Add skills to your profile", detail: "List the tools and qualifications you can demonstrate to get more relevant fit scores.", label: "Edit profile", destination: "profile" };
  const best = rankJobs(workspace, mode).find(({ job, fit }) => (fit.score ?? 0) > 0
    && !applications.some(({ jobId, status }) => jobId === job.id && status !== "Saved"));
  if (best) {
    const saved: Application = { jobId: best.job.id, status: "Saved", updatedAt: "", notes: "" };
    return { title: `Prioritize ${best.job.title}`, detail: getNextSteps(workspace, best.job, saved, now)[0].detail, label: "Review job fit", destination: "jobs", jobId: best.job.id };
  }
  return { title: "Find another role to evaluate", detail: "Browse the catalog or add a job description to compare it with your profile.", label: "Explore jobs", destination: "jobs" };
}

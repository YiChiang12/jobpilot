import type { Application, Job, Profile, Workspace } from "./models";

const aliases: Record<string, string[]> = {
  "SQL": ["sql", "structured query language"], "Python": ["python"], "Excel": ["excel", "spreadsheets"],
  "Data Visualization": ["data visualization", "data visualisation", "dashboards"],
  "User Research": ["user research", "ux research"], "Tableau": ["tableau"],
  "A/B Testing": ["a/b testing", "ab testing", "experimentation"],
  "Project Management": ["project management"],
  "Stakeholder Communication": ["stakeholder communication", "stakeholder management"],
  "Power BI": ["power bi"], "JavaScript": ["javascript", "js"], "TypeScript": ["typescript"],
  "React": ["react", "react.js"], "Figma": ["figma"], "Data Analysis": ["data analysis", "data analytics"],
  "Machine Learning": ["machine learning"], "Agile": ["agile", "scrum"],
  "Communication": ["communication skills"], "Customer Success": ["customer success"],
};

const normalize = (value: string) => value.trim().toLowerCase().replace(/\s+/g, " ");

function canonical(value: string) {
  const normalized = normalize(value);
  return Object.entries(aliases).find(([, terms]) => terms.includes(normalized))?.[0] ?? normalized;
}

export function uniqueList(input: string) {
  const entries = new Map<string, string>();
  for (const item of input.split(/[,\n]+/).map((value) => value.trim()).filter(Boolean)) {
    if (!entries.has(canonical(item))) entries.set(canonical(item), item);
  }
  return [...entries.values()];
}

export function extractQualifications(description: string, skills: string[]) {
  const text = normalize(description);
  const vocabulary = new Map(Object.entries(aliases));
  for (const skill of skills) {
    if (!vocabulary.has(canonical(skill))) vocabulary.set(skill, [normalize(skill)]);
  }
  return uniqueList([...vocabulary].filter(([, terms]) => terms.some((term) => {
    const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp(`(?:^|[^\\w])${escaped}(?=$|[^\\w])`).test(text);
  })).map(([skill]) => skill).join("\n"));
}

// ─── Algorithm 1: Qualification matching ─────────────────────────────────────
// FitScore = MatchedSkills / RequiredSkills × 100
// Denominator is requiredQualifications when defined; falls back to all
// qualifications for user-added jobs that have no required/preferred split.
export function analyzeFit(profile: Profile, job: Job) {
  const skills = new Set(profile.skills.map(canonical));
  const basis = job.requiredQualifications?.length ? job.requiredQualifications : job.qualifications;
  const matched = basis.filter((item) => skills.has(canonical(item)));
  const gaps = basis.filter((item) => !skills.has(canonical(item)));
  const score = basis.length ? Math.round(100 * matched.length / basis.length) : null;
  return { matched, gaps, score, basisIsRequired: !!job.requiredQualifications?.length };
}

// ─── Algorithm 2: History-aware ranking ──────────────────────────────────────
//
// FinalScore = (1 - w_h) × FitScore  +  w_h × HistorySignal
//
// HistorySignal  = Laplace-smoothed success rate for this job's category, [0–100]
//                  = (successes + α) / (total + 2α) × 100
//
// w_h (confidence weight) grows with available history data, capped at MAX_HW.
// When total applications in a category = 0 → w_h = 0 → pure profile-fit ranking.
//
// "Success" = any application in that category that reached Interviewing or Offer.
// Saved applications are excluded (they carry no outcome signal).

const ALPHA   = 1;    // Laplace smoothing parameter (add-one smoothing)
const MAX_HW  = 0.4;  // History weight ceiling — profile fit always dominates
const K       = 3;    // Apps needed to reach half of MAX_HW (confidence ramp speed)

export type JobCategory = "analytics" | "software-eng" | "data-science" | "marketing" | "finance" | "design" | "other";

export function categorizeJob(job: Job): JobCategory {
  const t = (job.title + " " + (job.company ?? "")).toLowerCase();
  if (/machine learning|ml engineer|data scientist|research scientist|quantitative researcher|research engineer|alignment/.test(t)) return "data-science";
  if (/software engineer|frontend engineer|platform engineer|backend engineer/.test(t)) return "software-eng";
  if (/product designer|ux research lead|hci|design system/.test(t)) return "design";
  if (/marketing|growth marketing|demand gen|content strateg|brand marketing/.test(t)) return "marketing";
  if (/banking|investment banking|equity research|portfolio analyst|finance analyst|venture capital/.test(t)) return "finance";
  return "analytics"; // analyst, operations analyst, business analyst, etc.
}

function confidenceWeight(totalApps: number): number {
  // Ramps from 0 → MAX_HW as totalApps grows; never exceeds MAX_HW
  return Math.min(MAX_HW, (totalApps / (totalApps + K)) * MAX_HW);
}

function laplaceSmoothRate(successes: number, total: number): number {
  return (successes + ALPHA) / (total + 2 * ALPHA); // returns [0, 1]
}

export interface RankedJob {
  job: Job;
  fitScore: number;        // Algorithm 1 score (shown in UI)
  historySignal: number;   // Laplace-smoothed category success rate [0–100]
  historyWeight: number;   // How much history contributed (0 = none, 0.4 = max)
  finalScore: number;      // Combined score used for ordering
  category: JobCategory;
}

export function rankJobs(profile: Profile, jobs: Job[], applications: Application[]): RankedJob[] {
  // Build per-category outcome counts from actual applications (exclude Saved)
  const history: Record<string, { successes: number; total: number }> = {};
  for (const app of applications) {
    if (app.status === "Saved") continue; // no outcome signal
    const job = jobs.find(({ id }) => id === app.jobId);
    if (!job) continue;
    const cat = categorizeJob(job);
    if (!history[cat]) history[cat] = { successes: 0, total: 0 };
    history[cat].total++;
    if (app.status === "Interviewing" || app.status === "Offer") history[cat].successes++;
  }

  return jobs.map((job) => {
    const { score } = analyzeFit(profile, job);
    const fitScore = score ?? 0;
    const cat = categorizeJob(job);
    const h = history[cat] ?? { successes: 0, total: 0 };
    const hw = confidenceWeight(h.total);
    const historySignal = Math.round(laplaceSmoothRate(h.successes, h.total) * 100);
    const finalScore = Math.round((1 - hw) * fitScore + hw * historySignal);
    return { job, fitScore, historySignal, historyWeight: hw, finalScore, category: cat };
  }).sort((a, b) => b.finalScore - a.finalScore);
}

export function workArrangement(job: Job) {
  return job.arrangement ?? (/^remote$/i.test(job.location.trim()) ? "Remote" : undefined);
}

export function applicationAction(application: Application, now = Date.now()) {
  switch (application.status) {
    case "Saved": return "Review the role and decide whether to apply.";
    case "Applied": return followupDue(application, now) ? "Check in on your application." : "Note any response or follow-up date.";
    case "Interviewing": return "Prepare examples that speak to the role.";
    case "Offer": return "Review the terms and your response deadline.";
    case "Rejected": return "Capture anything you'd use in your next application.";
    case "Closed": return "Keep any notes you want to refer back to.";
  }
}

export function followupDue(application: Application, now = Date.now()) {
  return application.status === "Applied" && now - Date.parse(application.updatedAt) >= 7 * 86400000;
}

export interface Recommendation {
  title: string;
  detail: string;
  label: string;
  destination: "tracker" | "jobs" | "profile";
  jobId?: string;
}

export function recommend(workspace: Workspace, now = Date.now()): Recommendation {
  const { applications, jobs, profile } = workspace;
  const active = applications.flatMap((item) => {
    const job = jobs.find(({ id }) => id === item.jobId);
    return job ? [{ ...item, job }] : [];
  }).sort((a, b) => a.updatedAt.localeCompare(b.updatedAt));

  const offer = active.find(({ status }) => status === "Offer");
  if (offer) return { title: `Review your offer from ${offer.job.company}`, detail: "Capture decision criteria and any response deadline in your notes.", label: "Review offer", destination: "tracker", jobId: offer.jobId };

  const interview = active.find(({ status }) => status === "Interviewing");
  if (interview) return { title: `Prepare for ${interview.job.company}`, detail: "Review the role and add interview prep notes to your application.", label: "Open application", destination: "tracker", jobId: interview.jobId };

  const followup = active.find((item) => followupDue(item, now));
  if (followup) return { title: `Follow up with ${followup.job.company}`, detail: "This application has been at the Applied stage for at least a week. Check for an update and record any response.", label: "Open application", destination: "tracker", jobId: followup.jobId };

  if (!profile.skills.length) return { title: "Add skills to your profile", detail: "List the tools and qualifications you can demonstrate to get more relevant fit scores.", label: "Edit profile", destination: "profile" };

  // Use history-aware ranking to surface the best unapplied job
  const unapplied = jobs.filter((job) => !applications.some(({ jobId, status }) => jobId === job.id && status !== "Saved"));
  const ranked = rankJobs(profile, unapplied, applications);
  const best = ranked[0];
  if (best && best.fitScore > 0) {
    const historyNote = best.historyWeight > 0 ? ` (boosted by your ${best.category} application history)` : "";
    return { title: `Prioritize ${best.job.title}`, detail: `You match ${best.fitScore}% of required qualifications at ${best.job.company}${historyNote}. Review the gaps before applying.`, label: "Review job fit", destination: "jobs", jobId: best.job.id };
  }
  return { title: "Find another role to evaluate", detail: "Browse the catalog or add a job description to see how its qualifications compare with your profile.", label: "Explore jobs", destination: "jobs" };
}

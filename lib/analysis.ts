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

export function analyzeFit(profile: Profile, job: Job) {
  const skills = new Set(profile.skills.map(canonical));
  const matched = job.qualifications.filter((item) => skills.has(canonical(item)));
  const gaps = job.qualifications.filter((item) => !skills.has(canonical(item)));
  const score = job.qualifications.length ? Math.round(100 * matched.length / job.qualifications.length) : null;
  return { matched, gaps, score };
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
    case "Rejected": return "Capture anything you’d use in your next application.";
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
  const best = jobs.filter((job) => !applications.some(({ jobId, status }) => jobId === job.id && status !== "Saved"))
    .map((job) => ({ job, score: analyzeFit(profile, job).score ?? 0 }))
    .sort((a, b) => b.score - a.score)[0];
  if (best?.score > 0) return { title: `Prioritize ${best.job.title}`, detail: `You match ${best.score}% of the listed qualifications at ${best.job.company}. Review the gaps before applying.`, label: "Review job fit", destination: "jobs", jobId: best.job.id };
  return { title: "Find another role to evaluate", detail: "Browse the catalog or add a job description to see how its qualifications compare with your profile.", label: "Explore jobs", destination: "jobs" };
}

import type { Application, Job, Profile } from "./models";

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

export function canonical(value: string) {
  const normalized = normalize(value);
  return Object.entries(aliases).find(([label, terms]) => normalize(label) === normalized || terms.includes(normalized))?.[0] ?? normalized;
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

export const fitWeights = { required: 0.8, preferred: 0.2 };

export function analyzeFit(profile: Profile, job: Job, weights = fitWeights) {
  const skills = new Set(profile.skills.map(canonical));
  const distinct = (items: string[]) => uniqueList(items.join("\n"));
  const required = distinct(job.requiredQualifications ?? []);
  const requiredKeys = new Set(required.map(canonical));
  const preferred = distinct(job.preferredQualifications ?? []).filter((item) => !requiredKeys.has(canonical(item)));
  const classified = new Set([...required, ...preferred].map(canonical));
  const unclassified = distinct(job.qualifications ?? []).filter((item) => !classified.has(canonical(item)));
  function compare(items: string[]) {
    const matched = items.filter((item) => skills.has(canonical(item)));
    const gaps = items.filter((item) => !skills.has(canonical(item)));
    return { matched, gaps, coverage: items.length ? matched.length / items.length : null };
  }

  const requirements = compare(required);
  const preferences = compare(preferred);
  const other = compare(unclassified);
  const r = requirements.coverage;
  const p = preferences.coverage;
  const coverage = r !== null && p !== null
    ? (r * weights.required + p * weights.preferred) / (weights.required + weights.preferred)
    : r ?? p ?? other.coverage;
  return {
    score: coverage === null ? null : 100 * coverage,
    matched: [...requirements.matched, ...preferences.matched, ...other.matched],
    requirements, preferences, other,
  };
}

export function workArrangement(job: Job) {
  return job.arrangement ?? (/^remote$/i.test(job.location.trim()) ? "Remote" : undefined);
}

export function followupDue(application: Application, now = Date.now()) {
  return application.status === "Applied" && now - Date.parse(application.updatedAt) >= 7 * 86400000;
}

import { Check, Minus } from "lucide-react";
import type { ReactNode } from "react";
import { analyzeFit, fitWeights, workArrangement } from "@/lib/analysis";
import type { Job, Profile, Status } from "@/lib/models";

export function PageHeading({ title, detail, action }: { title: string; detail: string; action?: ReactNode }) {
  return <header className="page-heading"><div><h1>{title}</h1><p>{detail}</p></div>{action}</header>;
}

export function initials(name: string) {
  return name.trim().split(/\s+/).slice(0, 2).map((word) => word[0]).join("").toUpperCase();
}

export function JobMark({ job }: { job: Job }) {
  return <span aria-hidden className={`job-mark mark-${job.id}`}>{initials(job.company)}</span>;
}

export function JobMeta({ job }: { job: Job }) {
  const arrangement = workArrangement(job);
  return <span className="job-meta">
    {[job.company, job.location, arrangement !== job.location ? arrangement : undefined].filter(Boolean).join(" · ")}
    {job.sample && <span className="sample-label">Sample</span>}
  </span>;
}

export function StatusDot({ status }: { status: Status }) {
  return <span className="status-dot" data-stage={status} aria-hidden />;
}

export function FitLabel({ score }: { score: number | null }) {
  return <span className="fit-label">{score === null ? "Unscored" : <><strong>{Math.round(score)}%</strong> fit</>}</span>;
}

export function FitDetails({ job, profile }: { job: Job; profile: Profile }) {
  const { requirements, preferences, other, score } = analyzeFit(profile, job);
  const groups = [
    { label: "Required qualifications", result: requirements },
    { label: "Preferred qualifications", result: preferences },
    { label: "Priority unclear", result: other },
  ];
  const hasPriority = requirements.coverage !== null || preferences.coverage !== null;
  return <section className="fit-details" aria-label="Qualification alignment">
    <div className="fit-overview">
      <div>
        <h3>Profile fit</h3>
        <p>{score === null ? "Add listed qualifications to calculate profile fit." : requirements.coverage !== null && preferences.coverage !== null
          ? `Required coverage contributes ${Math.round(100 * fitWeights.required / (fitWeights.required + fitWeights.preferred))}% and preferred coverage contributes the rest.`
          : hasPriority ? "The available qualification category contributes the full score."
            : "This score uses the listed qualifications with unclear priority."}</p>
      </div>
      {score !== null && <strong className="fit-number">{Math.round(score)}<span>%</span></strong>}
    </div>
    {score !== null && <progress value={score} max={100} aria-label="Weighted qualification coverage" />}
    {groups.filter(({ result }) => result.coverage !== null).map(({ label, result }) => <div className="preferred" key={label}>
      <h4>{label} · {result.matched.length}/{result.matched.length + result.gaps.length} matched</h4>
      <ul>
        {result.gaps.map((item) => <li key={item}>{item}<small><Minus size={13} aria-hidden /> Gap</small></li>)}
        {result.matched.map((item) => <li key={item}>{item}<small><Check size={13} aria-hidden /> In your profile</small></li>)}
      </ul>
    </div>)}
    {score !== null && <div className="fit-guidance"><small>Fit measures qualification coverage. The ranking score is a prioritization heuristic. Hiring likelihood is outside the scope of these scores.</small></div>}
  </section>;
}

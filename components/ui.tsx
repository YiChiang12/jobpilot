import { Check, Minus } from "lucide-react";
import type { ReactNode } from "react";
import { analyzeFit, workArrangement } from "@/lib/analysis";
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
  return <span className="fit-label">{score === null ? "Unscored" : <><strong>{score}%</strong> match</>}</span>;
}

export function FitDetails({ job, profile }: { job: Job; profile: Profile }) {
  const { matched, gaps, score } = analyzeFit(profile, job);
  const required = new Set(job.requiredQualifications ?? []);
  const preferred = job.preferredQualifications ?? [];
  const preferredFit = analyzeFit(profile, { ...job, qualifications: preferred });
  return <section className="fit-details" aria-label="Qualification alignment">
    <div className="fit-overview">
      <div>
        <h3>Qualification alignment</h3>
        <p>{score === null ? "Add listed qualifications to compare this role against your profile." : `Your profile covers ${matched.length} of ${job.qualifications.length} listed qualifications.`}</p>
      </div>
      {score !== null && <strong className="fit-number">{score}<span>%</span></strong>}
    </div>
    {score !== null && <progress value={score} max={100} aria-label="Share of listed qualifications matched" />}
    <div className="evidence-grid">
      <div>
        <h4><Check size={16} /> In your profile</h4>
        {matched.length ? <ul>{matched.map((item) => <li key={item}>{item}{required.has(item) && <small>Required</small>}</li>)}</ul> : <p>No listed matches yet.</p>}
      </div>
      <div>
        <h4><Minus size={16} /> To verify</h4>
        {gaps.length ? <ul>{gaps.map((item) => <li key={item}>{item}<small>{required.has(item) ? "Required" : "Priority unclear"}</small></li>)}</ul> : <p>{score === null ? "No qualifications available to check." : "All listed qualifications appear in your profile."}</p>}
      </div>
    </div>
    <div className="preferred">
      <h4>Preferred qualifications</h4>
      {preferred.length ? <ul>{preferred.map((item) => <li key={item}>{item}<small>{preferredFit.matched.includes(item) ? "In your profile" : "To verify"}</small></li>)}</ul> : <p>The listing hasn’t been marked with any preferred qualifications.</p>}
    </div>
    <div className="fit-guidance">
      <h4>Before you apply</h4>
      <p>{matched.length ? `Prepare a specific example of your work with ${matched.slice(0, 2).join(" and ")}.` : "Review the listing for qualifications you can demonstrate."}{gaps.length > 0 && ` Check how the employer describes ${gaps[0]} and whether it’s essential to the role.`}</p>
      <small>Alignment is based on skills in your profile and listed qualifications. Preferred qualifications are tracked separately.</small>
    </div>
  </section>;
}

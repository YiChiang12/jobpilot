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
  const { matched, gaps, score, basisIsRequired } = analyzeFit(profile, job);
  const preferred = job.preferredQualifications ?? [];
  const preferredFit = analyzeFit(profile, { ...job, qualifications: preferred, requiredQualifications: undefined });
  const basisLabel = basisIsRequired ? "required qualifications" : "listed qualifications";
  const basisCount = basisIsRequired ? (job.requiredQualifications?.length ?? 0) : job.qualifications.length;
  return <section className="fit-details" aria-label="Qualification alignment">
    <div className="fit-overview">
      <div>
        <h3>Qualification alignment</h3>
        <p>{score === null
          ? "Add listed qualifications to compare this role against your profile."
          : `Your profile covers ${matched.length} of ${basisCount} ${basisLabel}.`}
        </p>
      </div>
      {score !== null && <strong className="fit-number">{score}<span>%</span></strong>}
    </div>
    {score !== null && <progress value={score} max={100} aria-label={`${score}% of ${basisLabel} matched`} />}
    <div className="evidence-grid">
      <div>
        <h4><Check size={16} /> In your profile</h4>
        {matched.length
          ? <ul>{matched.map((item) => <li key={item}>{item}{basisIsRequired && <small>Required</small>}</li>)}</ul>
          : <p>No matches yet.</p>}
      </div>
      <div>
        <h4><Minus size={16} /> Gaps</h4>
        {gaps.length
          ? <ul>{gaps.map((item) => <li key={item}>{item}{basisIsRequired && <small>Required</small>}</li>)}</ul>
          : <p>{score === null ? "No qualifications available to check." : "All required qualifications are in your profile."}</p>}
      </div>
    </div>
    <div className="preferred">
      <h4>Preferred qualifications</h4>
      {preferred.length
        ? <ul>{preferred.map((item) => <li key={item}>{item}<small>{preferredFit.matched.includes(item) ? "In your profile" : "Not listed"}</small></li>)}</ul>
        : <p>No preferred qualifications listed.</p>}
    </div>
    <div className="fit-guidance">
      <h4>Before you apply</h4>
      <p>{matched.length
        ? `Prepare a specific example of your work with ${matched.slice(0, 2).join(" and ")}.`
        : "Review the listing for qualifications you can demonstrate."}
        {gaps.length > 0 && ` Check whether ${gaps[0]} is truly required or flexible for this role.`}
      </p>
      <small>Score = matched required skills ÷ total required skills × 100. Preferred qualifications are tracked separately and don’t affect the score.</small>
    </div>
  </section>;
}

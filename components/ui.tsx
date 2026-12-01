import { BriefcaseBusiness, Check, CircleHelp, Target } from "lucide-react";
import type { ReactNode } from "react";
import { analyzeFit } from "@/lib/analysis";
import type { Job, Profile } from "@/lib/models";

export function PageHeading({ title, detail, action }: { title: string; detail: string; action?: ReactNode }) {
  return <header className="page-heading"><div><h1>{title}</h1><p>{detail}</p></div>{action}</header>;
}

export function JobMark({ job }: { job: Job }) {
  return <span aria-hidden className={`job-mark mark-${job.id}`}>{job.sample ? job.company.charAt(0) : <BriefcaseBusiness size={19} />}</span>;
}

export function FitBadge({ score }: { score: number | null }) {
  return <span className={`badge ${score === null ? "" : score >= 75 ? "positive" : "fit"}`}>{score === null ? "Unscored" : `${score}% fit`}</span>;
}

export function FitDetails({ job, profile }: { job: Job; profile: Profile }) {
  const { matched, gaps, score } = analyzeFit(profile, job);
  return <section className="fit-details" aria-label="Job fit analysis">
    <div className="row between"><h3 className="row"><Target size={17} /> Qualification fit</h3><FitBadge score={score} /></div>
    {score === null ? <p>No qualifications were identified. Edit this job to add them manually.</p> : <>
      <progress value={score} max={100} aria-label="Qualification fit" />
      <div className="fit-grid">
        <div><h4 className="row"><Check size={16} /> Matched</h4><p>{matched.join(", ") || "None yet"}</p></div>
        <div><h4 className="row"><CircleHelp size={16} /> Gaps</h4><p>{gaps.join(", ") || "None listed"}</p></div>
      </div>
      <p className="fine">Based on {matched.length} of {job.qualifications.length} listed qualifications.</p>
    </>}
  </section>;
}

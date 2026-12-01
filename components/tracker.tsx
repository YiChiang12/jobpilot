import { statuses, type Application, type Status, type Workspace } from "@/lib/models";
import { useState } from "react";
import { JobMark, PageHeading } from "./ui";

function Notes({ application, onUpdate }: { application: Application; onUpdate: (data: Partial<Pick<Application, "status" | "notes">>) => void }) {
  return <form className="notes" onSubmit={(event) => {
    event.preventDefault();
    onUpdate({ notes: String(new FormData(event.currentTarget).get("notes")).trim() });
  }}>
    <label>Application notes<textarea name="notes" rows={3} defaultValue={application.notes} placeholder="Add a deadline, interview details, or follow-up notes." /></label>
    <button className="button secondary" type="submit">Save notes</button>
  </form>;
}

export function Tracker({ data, selected, onSelect, onUpdate, onBrowse }: {
  data: Workspace; selected?: string; onSelect: (id?: string) => void; onBrowse: () => void;
  onUpdate: (id: string, update: Partial<Pick<Application, "status" | "notes">>) => void;
}) {
  const [filter, setFilter] = useState<Status | "All">("All");
  const entries = data.applications.filter(({ status }) => filter === "All" || status === filter);
  return <>
    <PageHeading title="Application tracker" detail="Manage your pipeline and keep your next steps in one place." action={<button className="button secondary" onClick={onBrowse}>Explore jobs</button>} />
    <div className="stage-filters" aria-label="Filter applications by stage">
      {(["All", ...statuses] as const).map((stage) => <button key={stage} aria-pressed={filter === stage} className="button secondary" onClick={() => setFilter(stage)}>{stage} <span>{data.applications.filter(({ status }) => stage === "All" || stage === status).length}</span></button>)}
    </div>
    <div className="job-list">{entries.map((application) => {
      const job = data.jobs.find(({ id }) => id === application.jobId);
      if (!job) return null;
      return <article key={job.id} className="panel job-card">
        <div className="tracker-row">
          <button className="job-row" aria-expanded={selected === job.id} onClick={() => onSelect(selected === job.id ? undefined : job.id)}><JobMark job={job} /><span className="job-summary"><strong>{job.title}</strong><span>{job.company}{job.sample ? " · Sample" : ""}</span></span></button>
          <select aria-label={`Status for ${job.title}`} value={application.status} onChange={(event) => onUpdate(job.id, { status: event.target.value as Status })}>
            {statuses.map((status) => <option key={status}>{status}</option>)}
          </select>
        </div>
        {selected === job.id && <div className="job-detail">
          <p className="fine">Stage updated {new Date(application.updatedAt).toLocaleDateString()}</p>
          <Notes application={application} onUpdate={(update) => onUpdate(job.id, update)} />
        </div>}
      </article>;
    })}</div>
    {!entries.length && <p className="panel empty">No applications in this view.</p>}
  </>;
}

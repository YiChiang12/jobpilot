import { useState } from "react";
import { Bookmark, Plus, Search } from "lucide-react";
import { analyzeFit } from "@/lib/analysis";
import type { Job, Workspace } from "@/lib/models";
import { FitBadge, FitDetails, JobMark, PageHeading } from "./ui";

export function Jobs({ data, selected, onSelect, onAdd, onEdit, onTrack, onTracker }: {
  data: Workspace; selected?: string; onSelect: (id?: string) => void; onAdd: () => void;
  onEdit: (job: Job) => void; onTrack: (id: string) => void; onTracker: (id: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [source, setSource] = useState("all");
  const results = data.jobs.map((job) => ({ job, score: analyzeFit(data.profile, job).score }))
    .filter(({ job }) => (source === "all" || job.sample === (source === "sample")) &&
      [job.title, job.company, job.location, ...job.qualifications].some((item) => item.toLowerCase().includes(query.trim().toLowerCase())))
    .sort((a, b) => (b.score ?? -1) - (a.score ?? -1));
  return <>
    <PageHeading title="Discover jobs" detail="Explore sample roles and compare them with jobs you add." action={<button className="button primary" onClick={onAdd}><Plus size={18} /> Add a job</button>} />
    <div className="filters">
      <label className="search"><Search size={19} /><input type="search" aria-label="Search jobs" placeholder="Search job titles, companies, or skills" value={query} onChange={(event) => { setQuery(event.target.value); onSelect(); }} /></label>
      <select aria-label="Job source" value={source} onChange={(event) => { setSource(event.target.value); onSelect(); }}>
        <option value="all">All sources</option><option value="sample">Sample jobs</option><option value="custom">Jobs I added</option>
      </select>
    </div>
    <div className="job-list">
      {results.map(({ job, score }) => {
        const application = data.applications.find(({ jobId }) => jobId === job.id);
        return <article key={job.id} className="panel job-card">
          <button className="job-row" aria-expanded={selected === job.id} onClick={() => onSelect(selected === job.id ? undefined : job.id)}>
            <JobMark job={job} /><span className="job-summary"><strong>{job.title}</strong><span>{job.company}{job.location ? ` · ${job.location}` : ""}{job.sample ? " · Sample" : ""}</span></span><FitBadge score={score} />
          </button>
          {selected === job.id && <div className="job-detail">
            <p className="description">{job.description}</p><FitDetails job={job} profile={data.profile} />
            <div className="row wrap">
              {application ? <button className="button primary" onClick={() => onTracker(job.id)}>Open in tracker</button> : <button className="button primary" onClick={() => onTrack(job.id)}><Bookmark size={16} /> Save to tracker</button>}
              <button className="button secondary" onClick={() => onEdit(job)}>Edit job</button>
            </div>
          </div>}
        </article>;
      })}
      {!results.length && <p className="panel empty">No jobs match your search.</p>}
    </div>
  </>;
}

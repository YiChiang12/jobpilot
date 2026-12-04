import { useRef, useState } from "react";
import { Bookmark, Plus, Search } from "lucide-react";
import { workArrangement } from "@/lib/analysis";
import { rankJobs, rankingExplanation, type RankingMode } from "@/lib/ranking";
import type { StoredAnalysis } from "@/lib/ai";
import { arrangements, type Job, type Workspace } from "@/lib/models";
import { AiFit } from "./ai-fit";
import { FitDetails, FitLabel, JobMark, JobMeta, PageHeading } from "./ui";

export function Jobs({ data, selected, onSelect, onAdd, onEdit, onTrack, onTracker, mode, onMode, onAnalyzed }: {
  mode: RankingMode; onMode: (mode: RankingMode) => void;
  data: Workspace; selected?: string; onSelect: (id?: string) => void; onAdd: () => void;
  onEdit: (job: Job) => void; onTrack: (id: string) => void; onTracker: (id: string) => void;
  onAnalyzed: (jobId: string, analysis: StoredAnalysis) => void;
}) {
  const [query, setQuery] = useState("");
  const [source, setSource] = useState("all");
  const [arrangement, setArrangement] = useState("all");
  const details = useRef<HTMLElement>(null);
  const results = rankJobs(data, mode)
    .filter(({ job }) => {
      const application = data.applications.find((entry) => entry.jobId === job.id);
      const matchesSource = source === "all" || (source === "saved" ? application?.status === "Saved" : job.sample === (source === "sample"));
      const matchesArrangement = arrangement === "all" || (workArrangement(job) ?? "unknown") === arrangement;
      const searchable = [job.title, job.company, job.location, ...(job.qualifications ?? []), ...(job.requiredQualifications ?? []), ...(job.preferredQualifications ?? [])];
      return matchesSource && matchesArrangement && searchable.some((item) => item.toLowerCase().includes(query.trim().toLowerCase()));
    });
  const ranked = results.find(({ job }) => job.id === selected) ?? results[0];
  const job = ranked?.job;
  const application = data.applications.find((entry) => job && entry.jobId === job.id);

  function select(id: string) {
    onSelect(id);
    if (window.matchMedia("(max-width: 760px)").matches) {
      requestAnimationFrame(() => {
        details.current?.focus({ preventScroll: true });
        details.current?.scrollIntoView({ block: "start" });
      });
    }
  }

  return <>
    <PageHeading title="Discover jobs" detail="Compare roles with your skills and shortlist the opportunities you want to pursue."
      action={<button className="button primary" onClick={onAdd}><Plus size={17} /> Add a job</button>} />
    <div className="filters">
      <label className="search"><Search size={18} /><input type="search" aria-label="Search jobs" placeholder="Search roles, companies, or skills" value={query} onChange={(event) => { setQuery(event.target.value); onSelect(); }} /></label>
      <select aria-label="Job source" value={source} onChange={(event) => { setSource(event.target.value); onSelect(); }}>
        <option value="all">All opportunities</option><option value="saved">Shortlist</option><option value="sample">Sample jobs</option><option value="custom">Jobs I added</option>
      </select>
      <select aria-label="Work arrangement" value={arrangement} onChange={(event) => { setArrangement(event.target.value); onSelect(); }}>
        <option value="all">Any arrangement</option>{arrangements.map((value) => <option key={value}>{value}</option>)}<option value="unknown">Unspecified</option>
      </select>
      <select aria-label="Ranking mode" value={mode} onChange={(event) => onMode(event.target.value as RankingMode)}>
        <option value="profile">Profile-only ranking</option><option value="history">History-aware ranking</option>
      </select>
    </div>
    {results.length ? <div className="discover-grid">
      <section className="results" aria-label="Job search results">
        <div className="results-count"><span>{results.length} {results.length === 1 ? "opportunity" : "opportunities"}</span><span>{mode === "history" ? "By ranking score" : "By profile fit"}</span></div>
        <div className="panel divided result-list">{results.map(({ job: entry, fit, score }) => <button type="button" className="job-row result-row" key={entry.id} aria-current={entry.id === job?.id ? "true" : undefined} aria-controls="job-inspector" onClick={() => select(entry.id)}>
          <JobMark job={entry} />
          <span className="job-summary">
            <strong>{entry.title}</strong><JobMeta job={entry} />
            <span className="result-evidence"><FitLabel score={fit.score} />{mode === "history" && score !== null && <span>{score.toFixed(2)} ranking</span>}{fit.matched.length > 0 && <span>{fit.matched.slice(0, 2).join(" · ")}</span>}</span>
          </span>
        </button>)}</div>
      </section>
      {job && ranked && <article id="job-inspector" ref={details} tabIndex={-1} className="panel inspector" aria-labelledby="job-title">
        <header className="inspector-header">
          <div className="row"><JobMark job={job} /><div><h2 id="job-title">{job.title}</h2><JobMeta job={job} /></div></div>
          {!workArrangement(job) && <p className="fine">Work arrangement unspecified</p>}
          <div className="row wrap">
            {application ? <button className="button primary" onClick={() => onTracker(job.id)}>Open in applications</button> : <button className="button primary" onClick={() => onTrack(job.id)}><Bookmark size={16} /> Save to shortlist</button>}
            <button className="button secondary" onClick={() => onEdit(job)}>Edit job</button>
          </div>
        </header>
        <section className="ranking-details" aria-label="Ranking explanation">
          <h3>{ranked.score === null ? "Ranking score unavailable" : `Ranking score ${ranked.score.toFixed(2)}/100`}</h3>
          <p>{rankingExplanation(ranked, mode)}</p>
        </section>
        <AiFit key={job.id} job={job} profile={data.profile} analysis={data.analyses?.[job.id]} onAnalyzed={(analysis) => onAnalyzed(job.id, analysis)} />
        <FitDetails job={job} profile={data.profile} />
        <section className="description-section"><h3>About the role</h3><p className="description">{job.description}</p></section>
      </article>}
    </div> : <div className="panel empty">
      <h2>{data.jobs.length ? "No opportunities match" : "Add your first opportunity"}</h2>
      <p>{data.jobs.length ? "Try a different search or reset the filters." : "Paste a job description to compare its qualifications with your profile."}</p>
      {data.jobs.length ? <button className="button secondary" onClick={() => { setQuery(""); setSource("all"); setArrangement("all"); onSelect(); }}>Reset filters</button> : <button className="button primary" onClick={onAdd}>Add a job</button>}
    </div>}
  </>;
}

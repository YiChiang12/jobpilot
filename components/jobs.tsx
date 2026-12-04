import { useRef, useState } from "react";
import { Bookmark, Plus, Search, Users, ArrowRight } from "lucide-react";
import { rankJobs, workArrangement } from "@/lib/analysis";
import { arrangements, type Job, type Workspace } from "@/lib/models";
import { FitDetails, FitLabel, JobMark, JobMeta, PageHeading } from "./ui";

function postedLabel(iso?: string) {
  if (!iso) return null;
  const days = Math.floor((Date.now() - Date.parse(iso)) / 86400000);
  if (days <= 0) return "Posted today";
  if (days === 1) return "Posted yesterday";
  if (days < 7) return `Posted ${days}d ago`;
  if (days < 14) return "Posted 1 week ago";
  if (days < 30) return `Posted ${Math.floor(days / 7)}w ago`;
  return `Posted ${Math.floor(days / 30)}mo ago`;
}

export function Jobs({ data, selected, onSelect, onAdd, onEdit, onTrack, onTracker }: {
  data: Workspace; selected?: string; onSelect: (id?: string) => void; onAdd: () => void;
  onEdit: (job: Job) => void; onTrack: (id: string) => void; onTracker: (id: string) => void;
}) {
  const [query, setQuery] = useState("");
  const [source, setSource] = useState("all");
  const [arrangement, setArrangement] = useState("all");
  const [sponsorshipOnly, setSponsorshipOnly] = useState(false);
  const details = useRef<HTMLElement>(null);
  // Algorithm 2: history-aware ranking. rankJobs returns jobs already sorted by
  // finalScore (profile fit + history signal). fitScore is what we display.
  const ranked = rankJobs(data.profile, data.jobs, data.applications);
  const hasHistorySignal = ranked.some((r) => r.historyWeight > 0);
  const results = ranked
    .filter(({ job }) => {
      const application = data.applications.find((entry) => entry.jobId === job.id);
      const matchesSource = source === "all" || (source === "saved" ? application?.status === "Saved" : job.sample === (source === "sample"));
      const matchesArrangement = arrangement === "all" || (workArrangement(job) ?? "unknown") === arrangement;
      const matchesSponsorship = !sponsorshipOnly || job.sponsorship === true;
      const searchable = [job.title, job.company, job.location, ...job.qualifications, ...(job.preferredQualifications ?? [])];
      return matchesSource && matchesArrangement && matchesSponsorship && searchable.some((item) => item.toLowerCase().includes(query.trim().toLowerCase()));
    });
  const job = (results.find(({ job: j }) => j.id === selected) ?? results[0])?.job;
  const application = data.applications.find((entry) => job && entry.jobId === job.id);
  // Look up ranked entry for the inspector's history context
  const inspectorRank = ranked.find(({ job: j }) => j.id === job?.id);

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
      <button className={`filter-chip${sponsorshipOnly ? " active" : ""}`} onClick={() => { setSponsorshipOnly(!sponsorshipOnly); onSelect(); }} aria-pressed={sponsorshipOnly}>
        Sponsorship
      </button>
    </div>
    {results.length ? <div className="discover-grid">
      <section className="results" aria-label="Job search results">
        <div className="results-count">
          <span>{results.length} {results.length === 1 ? "opportunity" : "opportunities"}</span>
          <span className={hasHistorySignal ? "sort-label personalized" : "sort-label"}>
            {hasHistorySignal ? "Personalized for you" : "By alignment"}
          </span>
        </div>
        <div className="panel divided result-list">{results.map(({ job: entry, fitScore, historyWeight: hw }) => <button type="button" className="job-row result-row" key={entry.id} aria-current={entry.id === job?.id ? "true" : undefined} aria-controls="job-inspector" onClick={() => select(entry.id)}>
          <JobMark job={entry} />
          <span className="job-summary">
            <strong>{entry.title}</strong><JobMeta job={entry} />
            <span className="result-evidence">
              <FitLabel score={fitScore === 0 ? null : fitScore} />
              {hw > 0 && <span className="history-signal-pill">History</span>}
            </span>
            {postedLabel(entry.postedAt) && <span className="posted-label">{postedLabel(entry.postedAt)}</span>}
          </span>
        </button>)}</div>
      </section>
      {job && <article id="job-inspector" ref={details} tabIndex={-1} className="panel inspector" aria-labelledby="job-title">
        <header className="inspector-header">
          <div className="row"><JobMark job={job} /><div><h2 id="job-title">{job.title}</h2><JobMeta job={job} /></div></div>
          {!workArrangement(job) && <p className="fine">Work arrangement unspecified</p>}
          <div className="job-meta-badges">
            {postedLabel(job.postedAt) && <span className="posted-label">{postedLabel(job.postedAt)}</span>}
            {job.sponsorship && <span className="sponsorship-badge">Sponsors visa</span>}
            {job.referralRecommended
              ? <span className="referral-badge"><Users size={12} /> Get a referral first</span>
              : <span className="direct-badge"><ArrowRight size={12} /> Apply directly</span>}
          </div>
          <div className="row wrap">
            {application ? <button className="button primary" onClick={() => onTracker(job.id)}>Open in applications</button> : <button className="button primary" onClick={() => onTrack(job.id)}><Bookmark size={16} /> Save to shortlist</button>}
            <button className="button secondary" onClick={() => onEdit(job)}>Edit job</button>
          </div>
        </header>
        {job.contactName && <section className="contact-section">
          <h3>Recruiter</h3>
          <div className="contact-card">
            <div><strong className="contact-name">{job.contactName}</strong><span className="contact-title">{job.contactTitle}</span></div>
            {job.contactUrl && <a className="button secondary" href={job.contactUrl} target="_blank" rel="noreferrer">Connect on LinkedIn</a>}
          </div>
        </section>}
        {inspectorRank && inspectorRank.historyWeight > 0 && (
          <div className="history-context">
            <strong>Why this ranking?</strong>
            <p>Your <em>{inspectorRank.category}</em> application history is influencing this order. Category success rate: {inspectorRank.historySignal}% · History weight: {Math.round(inspectorRank.historyWeight * 100)}% of score.</p>
          </div>
        )}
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

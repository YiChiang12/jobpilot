import { Bookmark, Compass, Mail, Plus } from "lucide-react";
import { analyzeFit, followupDue, recommend } from "@/lib/analysis";
import { statuses, type Workspace } from "@/lib/models";
import { FitLabel, JobMark, JobMeta, PageHeading, StatusDot } from "./ui";

export function Dashboard({ data, onBrowse, onAdd, onJob, onTracker, onRecommendation, onInbox, pendingEmails }: {
  data: Workspace; onBrowse: () => void; onAdd: () => void; onJob: (id: string) => void; onTracker: (id?: string) => void;
  onRecommendation: (action: ReturnType<typeof recommend>) => void; onInbox: () => void; pendingEmails: number;
}) {
  const { profile, jobs, applications } = data;
  const ranked = jobs.filter((job) => !applications.some((entry) => entry.jobId === job.id && entry.status !== "Saved"))
    .map((job) => ({ job, fit: analyzeFit(profile, job) }))
    .filter(({ fit }) => fit.matched.length > 0)
    .sort((a, b) => (b.fit.score ?? -1) - (a.fit.score ?? -1));
  const saved = applications.filter(({ status }) => status === "Saved").length;
  const active = applications.filter(({ status }) => status === "Applied" || status === "Interviewing" || status === "Offer").length;
  const action = recommend(data);
  const actionJob = jobs.find(({ id }) => id === action.jobId);
  const followups = applications.filter((entry) => followupDue(entry)).flatMap((entry) => {
    const job = jobs.find(({ id }) => id === entry.jobId);
    return job ? [job] : [];
  });

  return <>
    <PageHeading title={`Welcome back, ${profile.name.trim().split(/\s+/)[0]}`}
      detail={applications.length ? `You have ${saved} saved ${saved === 1 ? "role" : "roles"} and ${active} active ${active === 1 ? "application" : "applications"}.` : "Start by saving a role you’d like to explore."}
      action={<button className="button secondary" onClick={onAdd}><Plus size={17} /> Add a job</button>} />
    <div className="dashboard-grid">
      <div className="dashboard-main">
        <section className="recommendation">
          <div className="recommend-label"><Compass size={17} /> Your next move</div>
          <h2>{action.title}</h2>
          <p>{action.detail}</p>
          {actionJob?.sample && <span className="hero-sample">Sample opportunity</span>}
          <button className="button recommend-button" onClick={() => onRecommendation(action)}>{action.label}</button>
        </section>
        <section className="opportunities">
          <div className="section-header row between wrap"><div><h2>Opportunities worth your time</h2><p>Open roles with qualifications you can already speak to.</p></div><button className="button text-button" onClick={onBrowse}>Discover jobs</button></div>
          <div className="panel divided">
            {ranked.slice(0, 4).map(({ job, fit }) => <button className="job-row" key={job.id} onClick={() => onJob(job.id)}>
              <JobMark job={job} />
              <span className="job-summary"><strong>{job.title}</strong><JobMeta job={job} /><span className="match-preview">{fit.matched.slice(0, 3).join(" · ")}</span></span>
              <FitLabel score={fit.score} />
            </button>)}
            {!ranked.length && <div className="empty"><h3>No matching opportunities to prioritize</h3><p>Explore the catalog, add a job description, or update the skills in your profile.</p></div>}
          </div>
        </section>
      </div>
      <aside className="dashboard-side" aria-label="Application progress">
        <section className="panel progress-panel">
          <h2>Application progress</h2>
          {applications.length ? <>
            <ul className="progress-list">{statuses.map((status) => {
              const count = applications.filter((entry) => entry.status === status).length;
              return count || status !== "Closed" ? <li key={status}><span><StatusDot status={status} />{status}</span><strong>{count}</strong></li> : null;
            })}</ul>
            {applications.some((entry) => jobs.find((job) => job.id === entry.jobId)?.sample) && <p className="fine">Includes sample applications.</p>}
            <button className="button secondary" onClick={() => onTracker()}>View applications</button>
          </> : <div className="progress-empty"><Bookmark size={20} /><p>Save a job to start tracking your progress.</p><button className="button secondary" onClick={onBrowse}>Find a role</button></div>}
        </section>
        {followups.length > 0 && <section className="panel followups">
          <h2>Follow-ups to consider</h2>
          <p>These applications have been at the Applied stage for at least a week.</p>
          {followups.map((job) => <button className="button text-button" key={job.id} onClick={() => onTracker(job.id)}>{job.company}{job.sample ? " · Sample" : ""}</button>)}
        </section>}
        {pendingEmails > 0 && <section className="panel inbox-nudge" onClick={onInbox}>
          <div className="inbox-nudge-inner">
            <span className="inbox-nudge-icon"><Mail size={18} /></span>
            <div>
              <strong>{pendingEmails} new {pendingEmails === 1 ? "update" : "updates"} in your inbox</strong>
              <p>JobPilot detected application updates from your Gmail. Tap to review.</p>
            </div>
          </div>
        </section>}
      </aside>
    </div>
  </>;
}

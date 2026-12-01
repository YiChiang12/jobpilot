import { Activity, Bookmark, BriefcaseBusiness, Plus, Sparkles, Target } from "lucide-react";
import { analyzeFit, recommend } from "@/lib/analysis";
import type { Workspace } from "@/lib/models";
import { FitBadge, JobMark, PageHeading } from "./ui";

export function Dashboard({ data, onBrowse, onAdd, onJob, onRecommendation }: {
  data: Workspace; onBrowse: () => void; onAdd: () => void; onJob: (id: string) => void;
  onRecommendation: (action: ReturnType<typeof recommend>) => void;
}) {
  const { profile, jobs, applications } = data;
  const ranked = jobs.map((job) => ({ job, fit: analyzeFit(profile, job) }))
    .sort((a, b) => (b.fit.score ?? -1) - (a.fit.score ?? -1));
  const stats = [
    { label: "Jobs evaluated", value: ranked.filter(({ fit }) => fit.score !== null).length, icon: BriefcaseBusiness, color: "violet" },
    { label: "Saved jobs", value: applications.filter(({ status }) => status === "Saved").length, icon: Bookmark, color: "blue" },
    { label: "Active applications", value: applications.filter(({ status }) => ["Applied", "Interviewing", "Offer"].includes(status)).length, icon: Activity, color: "green" },
  ];
  const action = recommend(data);
  return <>
    <PageHeading title={`Welcome back, ${profile.name.split(/\s+/)[0]}`} detail="Here’s where your job search stands and what to do next." action={<button className="button primary" onClick={onAdd}><Plus size={18} /> Add a job</button>} />
    <div className="stats">{stats.map(({ label, value, icon: Icon, color }) => <div className="panel stat" key={label}><span className={`stat-icon ${color}`}><Icon size={20} /></span><div><p>{label}</p><strong>{value}</strong></div></div>)}</div>
    <section className="recommendation">
      <div className="recommend-copy"><div className="recommend-label"><Sparkles size={17} /> Recommended next action</div><h2>{action.title}</h2><p>{action.detail}</p><button className="button recommend-button" onClick={() => onRecommendation(action)}>{action.label}</button></div>
      <div className="radar" aria-hidden><i /><i /><i /><Target size={104} strokeWidth={0.8} /></div>
    </section>
    <section className="panel dashboard-jobs">
      <div className="section-header row between"><div><h2>Top job matches</h2><p>Ranked by fit with your current skills.</p></div><button className="button secondary" onClick={onBrowse}>Explore jobs</button></div>
      {ranked.slice(0, 3).map(({ job, fit }) => <button className="job-row" key={job.id} onClick={() => onJob(job.id)}>
        <JobMark job={job} /><span className="job-summary"><strong>{job.title}</strong><span>{job.company}{job.location ? ` · ${job.location}` : ""}{job.sample ? " · Sample" : ""}</span></span><FitBadge score={fit.score} />
      </button>)}
      {!ranked.length && <p className="empty">Add a job to see your first match.</p>}
    </section>
  </>;
}

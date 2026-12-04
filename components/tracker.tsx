import { analyzeFit, applicationAction } from "@/lib/analysis";
import { getNextSteps } from "@/lib/actions";
import { statuses, type Application, type Status, type Workspace } from "@/lib/models";
import { BookOpen, Check, Copy, ExternalLink, MessageSquare, Users } from "lucide-react";
import { useState } from "react";
import { FitLabel, JobMark, JobMeta, PageHeading, StatusDot } from "./ui";

type Update = Partial<Pick<Application, "status" | "notes">>;
const dateFormat = new Intl.DateTimeFormat(undefined, { month: "short", day: "numeric", year: "numeric" });

const stepIcon = { connect: ExternalLink, learn: BookOpen, followup: MessageSquare, prepare: MessageSquare, referral: Users };
const stepColor = { connect: "#dce9de", learn: "#e8e4f7", followup: "#fdf3e3", prepare: "#fdf3e3", referral: "#e8f0fb" };
const stepInk = { connect: "#335947", learn: "#4a3d7a", followup: "#7a5222", prepare: "#7a5222", referral: "#1e4a85" };

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  function copy() {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }
  return <button className={`copy-btn${copied ? " copied" : ""}`} onClick={copy} aria-label="Copy message to clipboard">
    {copied ? <><Check size={12} />Copied!</> : <><Copy size={12} />Copy message</>}
  </button>;
}

function ActionCards({ jobId, status }: { jobId: string; status: Status }) {
  const steps = getNextSteps(jobId, status);
  if (!steps.length) return null;
  return <div className="action-cards">
    <h4>Your next steps</h4>
    {steps.map((step, i) => {
      const Icon = stepIcon[step.type];
      const inner = <>
        <span className="action-card-icon" style={{ background: stepColor[step.type], color: stepInk[step.type] }}><Icon size={15} /></span>
        <span className="action-card-body">
          <span className="action-card-label">{step.label}</span>
          <span className="action-card-detail">{step.detail}</span>
          {step.messageTemplate && <span className="action-card-message">{step.messageTemplate}<CopyButton text={step.messageTemplate} /></span>}
        </span>
        {step.url && !step.messageTemplate && <ExternalLink size={14} style={{ color: "var(--muted)", flexShrink: 0 }} />}
      </>;
      return step.url
        ? <a key={i} className="action-card" href={step.url} target="_blank" rel="noreferrer">{inner}</a>
        : <div key={i} className="action-card">{inner}</div>;
    })}
  </div>;
}

function Notes({ application, onUpdate }: { application: Application; onUpdate: (data: Update) => void }) {
  return <form className="notes" onSubmit={(event) => {
    event.preventDefault();
    onUpdate({ notes: String(new FormData(event.currentTarget).get("notes")).trim() });
  }}>
    <label>Application notes<textarea name="notes" rows={3} defaultValue={application.notes} placeholder="Add a deadline, interview detail, or follow-up note." /></label>
    <button className="button secondary" type="submit">Save notes</button>
  </form>;
}

export function Tracker({ data, selected, onSelect, onUpdate, onBrowse, onJob }: {
  data: Workspace; selected?: string; onSelect: (id?: string) => void; onBrowse: () => void; onJob: (id: string) => void;
  onUpdate: (id: string, update: Update) => void;
}) {
  const [filter, setFilter] = useState<Status | "All">("All");
  const stages = statuses.filter((status) => status !== "Closed" || data.applications.some((entry) => entry.status === "Closed"));
  const entries = data.applications.filter(({ status }) => filter === "All" || status === filter)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  return <>
    <PageHeading title="Applications" detail="Keep track of where you stand and what each opportunity needs next."
      action={<button className="button secondary" onClick={onBrowse}>Discover jobs</button>} />
    <div className="stage-filters" role="group" aria-label="Filter applications by stage">
      {(["All", ...stages] as const).map((stage) => <button key={stage} aria-pressed={filter === stage} className="stage-filter" onClick={() => setFilter(stage)}>
        {stage !== "All" && <StatusDot status={stage} />}{stage}<span>{data.applications.filter(({ status }) => stage === "All" || status === stage).length}</span>
      </button>)}
    </div>
    {entries.length ? <section className="panel tracker-list" aria-label="Tracked applications">
      <div className="tracker-labels" aria-hidden><span>Opportunity</span><span>Next step</span><span>Stage</span></div>
      {entries.map((application) => {
        const job = data.jobs.find(({ id }) => id === application.jobId);
        if (!job) return null;
        const date = Date.parse(application.updatedAt);
        return <article key={job.id} className="tracker-entry">
          <div className="tracker-row">
            <button className="job-row" aria-expanded={selected === job.id} aria-controls={selected === job.id ? `notes-${job.id}` : undefined} onClick={() => onSelect(selected === job.id ? undefined : job.id)}>
              <JobMark job={job} /><span className="job-summary"><strong>{job.title}</strong><JobMeta job={job} /><FitLabel score={analyzeFit(data.profile, job).score} /></span>
            </button>
            <div className="tracker-next">{applicationAction(application)}</div>
            <div className="tracker-stage">
              <label className="stage-control" data-stage={application.status}><StatusDot status={application.status} />
                <select aria-label={`Status for ${job.title}`} value={application.status} onChange={(event) => onUpdate(job.id, { status: event.target.value as Status })}>
                  {statuses.map((status) => <option key={status}>{status}</option>)}
                </select>
              </label>
              {Number.isFinite(date) && <small>Stage updated <time dateTime={application.updatedAt}>{dateFormat.format(date)}</time></small>}
            </div>
          </div>
          {selected === job.id && <div id={`notes-${job.id}`} className="tracker-details">
            <ActionCards jobId={job.id} status={application.status} />
            <Notes application={application} onUpdate={(update) => onUpdate(job.id, update)} />
            <button className="button text-button" onClick={() => onJob(job.id)}>Review job fit</button>
          </div>}
        </article>;
      })}
    </section> : <div className="panel empty">
      <h2>{data.applications.length ? `No applications in ${filter}` : "Start your shortlist"}</h2>
      <p>{data.applications.length ? "Choose another stage to see the rest of your pipeline." : "Save an opportunity from Discover Jobs to keep its status and notes here."}</p>
      <button className="button secondary" onClick={data.applications.length ? () => setFilter("All") : onBrowse}>{data.applications.length ? "View all applications" : "Discover jobs"}</button>
    </div>}
  </>;
}

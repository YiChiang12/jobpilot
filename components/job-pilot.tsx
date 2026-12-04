"use client";

import { useEffect, useState } from "react";
import { BriefcaseBusiness, Check, ClipboardList, LayoutDashboard, Mail, Navigation, UserRound } from "lucide-react";
import type { StoredAnalysis } from "@/lib/ai";
import type { EmailNotification, Job, Workspace } from "@/lib/models";
import { sampleEmails, sampleWorkspace } from "@/lib/sample";
import { confirmEmail, updateApplication, type ApplicationUpdate } from "@/lib/applications";
import type { RankingMode } from "@/lib/ranking";
import { readWorkspace, resetDemoWorkspace, writeWorkspace } from "@/lib/storage";
import { Dashboard } from "./dashboard";
import { JobForm, ProfileForm } from "./forms";
import { Inbox } from "./inbox";
import { Jobs } from "./jobs";
import { Tracker } from "./tracker";
import { initials, PageHeading } from "./ui";

const navigation = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "jobs", label: "Discover Jobs", icon: BriefcaseBusiness },
  { key: "tracker", label: "Applications", icon: ClipboardList },
  { key: "profile", label: "My Profile", icon: UserRound },
  { key: "inbox", label: "Inbox", icon: Mail },
] as const;
type View = typeof navigation[number]["key"];

export function JobPilot() {
  const [data, setData] = useState<Workspace | null>(null);
  const [mode, setMode] = useState<RankingMode>("history");
  const [view, setView] = useState<View>("dashboard");
  const [selected, setSelected] = useState<string>();
  const [editor, setEditor] = useState<{ job?: Job } | null>(null);
  const [feedback, setFeedback] = useState("");
  const [storageWarning, setStorageWarning] = useState("");

  // Browser storage is read after hydration so the first server and client renders agree.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    try {
      const workspace = readWorkspace();
      writeWorkspace(workspace);
      setData(workspace);
    } catch {
      setData(sampleWorkspace());
      setStorageWarning("Saved data could not be loaded. This session opened with sample data.");
    }
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  function commit(next: Workspace, message: string) {
    setData(next);
    setFeedback(message);
    try {
      writeWorkspace(next);
      setStorageWarning("");
    } catch {
      setStorageWarning("Browser storage is unavailable. Changes may be lost when you reload.");
    }
  }

  function navigate(next: View, id?: string) {
    setView(next);
    setSelected(id);
    setEditor(null);
    setFeedback("");
    window.scrollTo(0, 0);
    document.getElementById("main-content")?.focus({ preventScroll: true });
  }

  function openEditor(job?: Job) {
    navigate("jobs");
    setEditor({ job });
  }

  if (!data) return <main className="loading" aria-busy="true">Loading JobPilot…</main>;
  const workspace = data;
  const { profile, jobs, applications } = workspace;

  function saveJob(job: Job) {
    navigate("jobs", job.id);
    commit({ ...workspace, jobs: jobs.some(({ id }) => id === job.id) ? jobs.map((entry) => entry.id === job.id ? job : entry) : [...jobs, job] }, "Job saved. Fit analysis is ready.");
  }

  function trackJob(jobId: string) {
    if (applications.some((application) => application.jobId === jobId)) return;
    commit({ ...workspace, applications: [...applications, { jobId, status: "Saved", updatedAt: new Date().toISOString(), notes: "" }] }, "Job added to your tracker.");
  }

  function handleApplicationUpdate(jobId: string, update: ApplicationUpdate) {
    commit(updateApplication(workspace, jobId, update), update.status ? "Application status updated." : "Notes saved.");
  }

  function saveAnalysis(jobId: string, analysis: StoredAnalysis) {
    commit({ ...workspace, analyses: { ...workspace.analyses, [jobId]: analysis } }, "AI analysis ready. Next steps are up to date.");
  }

  function handleEmailUpdate(notification: EmailNotification) {
    const next = confirmEmail(workspace, notification);
    if (next !== workspace) commit(next, "Simulated update confirmed. Rankings and next steps are up to date.");
  }

  function resetDemo() {
    if (!window.confirm("Load the synthetic demo dataset? A backup of the current saved workspace will be kept in this browser.")) return;
    try {
      setData(resetDemoWorkspace());
      setStorageWarning("");
      setFeedback("Demo dataset loaded. A backup of any previous saved workspace is in browser storage.");
    } catch {
      setStorageWarning("Browser storage could not save the demo dataset.");
    }
  }

  const emails = sampleEmails
    .filter((email) => applications.some(({ jobId }) => jobId === email.jobId) && jobs.some(({ id, sample }) => id === email.jobId && sample))
    .map((email) => ({ ...email, applied: email.applied || Boolean(workspace.confirmedEmailIds?.includes(email.id)) }));
  const pendingEmails = emails.filter((e) => !e.applied).length;

  return <div className="shell">
    <a className="skip-link" href="#main-content">Skip to content</a>
    <aside className="sidebar">
      <button className="brand" onClick={() => navigate("dashboard")}><span className="brand-icon"><Navigation size={20} strokeWidth={1.8} /></span><span>JobPilot</span></button>
      <nav aria-label="Workspace">{navigation.map(({ key, label, icon: Icon }) => <button key={key} className="nav-item" aria-current={view === key ? "page" : undefined} onClick={() => navigate(key)}>
        <span className="nav-icon-wrap">
          <Icon size={19} />
          {key === "inbox" && pendingEmails > 0 && <span className="nav-badge">{pendingEmails}</span>}
        </span>
        <span>{label}</span>
      </button>)}</nav>
      <button className="sidebar-profile" onClick={() => navigate("profile")}><span className="avatar" aria-hidden>{initials(profile.name)}</span><span><strong>{profile.name}</strong><small>{profile.target || "My profile"}</small></span></button>
    </aside>
    <div className="workspace">
      <main className="main" id="main-content" tabIndex={-1}>
        {storageWarning && <p className="notice" role="alert">{storageWarning}</p>}
        {feedback && <p className="notice success" role="status"><Check size={17} aria-hidden />{feedback}</p>}
        {view === "dashboard" && <Dashboard data={data} mode={mode} onBrowse={() => navigate("jobs")} onAdd={() => openEditor()} onJob={(id) => navigate("jobs", id)} onTracker={(id) => navigate("tracker", id)} onRecommendation={(action) => navigate(action.destination, action.jobId)} onInbox={() => navigate("inbox")} pendingEmails={pendingEmails} />}
        {view === "jobs" && (editor ? <>
          <PageHeading title={editor.job ? "Edit job" : "Analyze a job"} detail="Review the qualifications used to calculate your fit." />
          <JobForm job={editor.job} profile={profile} onSave={saveJob} onCancel={() => navigate("jobs", editor.job?.id)} />
        </> : <Jobs data={data} mode={mode} onMode={setMode} selected={selected} onSelect={setSelected} onAdd={() => openEditor()} onEdit={openEditor} onTrack={trackJob} onTracker={(id) => navigate("tracker", id)} onAnalyzed={saveAnalysis} />)}
        {view === "tracker" && <Tracker data={data} selected={selected} onSelect={setSelected} onUpdate={handleApplicationUpdate} onBrowse={() => navigate("jobs")} onJob={(id) => navigate("jobs", id)} />}
        {view === "profile" && <><ProfileForm profile={profile} onSave={(candidate) => commit({ ...data, profile: candidate }, "Profile saved. Job fit scores are up to date.")} /><button className="button secondary" onClick={resetDemo}>Load demo dataset</button></>}
        {view === "inbox" && <Inbox emails={emails} onUpdateStatus={handleEmailUpdate} onApplication={(id) => navigate("tracker", id)} />}
      </main>
      <footer className="footer">JobPilot · Cornell Tech Product Studio</footer>
    </div>
  </div>;
}

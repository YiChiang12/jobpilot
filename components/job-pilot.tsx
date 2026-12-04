"use client";

import { useEffect, useState } from "react";
import { BriefcaseBusiness, Check, ClipboardList, LayoutDashboard, Mail, Navigation, UserRound } from "lucide-react";
import type { Application, EmailNotification, Job, Workspace } from "@/lib/models";
import { personas, type Persona } from "@/lib/personas";
import { readWorkspace, writeWorkspace } from "@/lib/storage";
import { Dashboard } from "./dashboard";
import { JobForm, ProfileForm } from "./forms";
import { Inbox } from "./inbox";
import { Jobs } from "./jobs";
import { PersonaSwitcher } from "./persona-switcher";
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

const defaultPersona = personas[0];

export function JobPilot() {
  const [data, setData] = useState<Workspace | null>(null);
  const [emails, setEmails] = useState<EmailNotification[]>(defaultPersona.emails);
  const [currentPersonaId, setCurrentPersonaId] = useState<string>(defaultPersona.id);
  const [currentEmail, setCurrentEmail] = useState<string>(defaultPersona.email);
  const [showSwitcher, setShowSwitcher] = useState(false);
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
      setData(defaultPersona.workspace);
      setStorageWarning("Saved data could not be loaded. This session opened with sample data.");
    }
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  function switchPersona(persona: Persona) {
    setData(persona.workspace);
    setEmails(persona.emails);
    setCurrentPersonaId(persona.id);
    setCurrentEmail(persona.email);
    setSelected(undefined);
    setEditor(null);
    setFeedback("");
    setStorageWarning("Demo mode: showing " + persona.workspace.profile.name + "'s profile. Changes won't be saved.");
    window.scrollTo(0, 0);
  }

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

  function updateApplication(jobId: string, update: Partial<Pick<Application, "status" | "notes">>) {
    commit({ ...workspace, applications: applications.map((entry) => entry.jobId === jobId ? {
      ...entry, ...update, updatedAt: update.status && update.status !== entry.status ? new Date().toISOString() : entry.updatedAt,
    } : entry) }, update.status ? "Application status updated." : "Notes saved.");
  }

  function handleEmailUpdate(notification: EmailNotification) {
    updateApplication(notification.jobId, { status: notification.detectedStatus });
    setEmails((prev) => prev.map((e) => e.id === notification.id ? { ...e, applied: true } : e));
  }

  const pendingEmails = emails.filter((e) => !e.applied).length;

  return <div className="shell">
    <a className="skip-link" href="#main-content">Skip to content</a>
    {showSwitcher && <PersonaSwitcher current={currentPersonaId} onSwitch={switchPersona} onClose={() => setShowSwitcher(false)} />}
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
      <button className="persona-switch-btn" onClick={() => setShowSwitcher(true)}>Switch demo profile</button>
    </aside>
    <div className="workspace">
      <main className="main" id="main-content" tabIndex={-1}>
        {storageWarning && <p className="notice" role="alert">{storageWarning}</p>}
        {feedback && <p className="notice success" role="status"><Check size={17} aria-hidden />{feedback}</p>}
        {view === "dashboard" && <Dashboard data={data} onBrowse={() => navigate("jobs")} onAdd={() => openEditor()} onJob={(id) => navigate("jobs", id)} onTracker={(id) => navigate("tracker", id)} onRecommendation={(action) => navigate(action.destination, action.jobId)} onInbox={() => navigate("inbox")} pendingEmails={pendingEmails} />}
        {view === "jobs" && (editor ? <>
          <PageHeading title={editor.job ? "Edit job" : "Analyze a job"} detail="Review the qualifications used to calculate your fit." />
          <JobForm job={editor.job} profile={profile} onSave={saveJob} onCancel={() => navigate("jobs", editor.job?.id)} />
        </> : <Jobs data={data} selected={selected} onSelect={setSelected} onAdd={() => openEditor()} onEdit={openEditor} onTrack={trackJob} onTracker={(id) => navigate("tracker", id)} />)}
        {view === "tracker" && <Tracker data={data} selected={selected} onSelect={setSelected} onUpdate={updateApplication} onBrowse={() => navigate("jobs")} onJob={(id) => navigate("jobs", id)} />}
        {view === "profile" && <ProfileForm profile={profile} onSave={(candidate) => commit({ ...data, profile: candidate }, "Profile saved. Job fit scores are up to date.")} />}
        {view === "inbox" && <Inbox emails={emails} email={currentEmail} onUpdateStatus={handleEmailUpdate} />}
      </main>
      <footer className="footer">JobPilot · Cornell Tech Product Studio</footer>
    </div>
  </div>;
}

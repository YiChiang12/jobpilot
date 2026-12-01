"use client";

import { useEffect, useState } from "react";
import { BriefcaseBusiness, ClipboardList, Compass, LayoutDashboard, UserRound } from "lucide-react";
import type { Application, Job, Workspace } from "@/lib/models";
import { sampleWorkspace } from "@/lib/sample";
import { readWorkspace, writeWorkspace } from "@/lib/storage";
import { Dashboard } from "./dashboard";
import { JobForm, ProfileForm } from "./forms";
import { Jobs } from "./jobs";
import { Tracker } from "./tracker";
import { PageHeading } from "./ui";

const navigation = [
  { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { key: "jobs", label: "Discover Jobs", icon: BriefcaseBusiness },
  { key: "tracker", label: "Applications", icon: ClipboardList },
  { key: "profile", label: "My Profile", icon: UserRound },
] as const;
type View = typeof navigation[number]["key"];

export function JobPilot() {
  const [data, setData] = useState<Workspace | null>(null);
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
  }

  function openEditor(job?: Job) {
    navigate("jobs");
    setEditor({ job });
  }

  if (!data) return <main className="loading" aria-busy="true">Loading JobPilot…</main>;
  const workspace = data;
  const { profile, jobs, applications } = workspace;
  const initials = profile.name.split(/\s+/).slice(0, 2).map((word) => word[0]).join("").toUpperCase();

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

  return <div className="shell">
    <aside className="sidebar">
      <button className="brand" onClick={() => navigate("dashboard")}><span className="brand-icon"><Compass size={23} /></span><span>JobPilot</span></button>
      <nav aria-label="Workspace">{navigation.map(({ key, label, icon: Icon }) => <button key={key} className="nav-item" aria-current={view === key ? "page" : undefined} onClick={() => navigate(key)}><Icon size={19} /><span>{label}</span></button>)}</nav>
      <button className="sidebar-profile" onClick={() => navigate("profile")}><span className="avatar">{initials}</span><span><strong>{profile.name}</strong><small>{profile.target || "My profile"}</small></span></button>
    </aside>
    <div className="workspace">
      <header className="topbar"><span>{navigation.find(({ key }) => key === view)?.label}</span><span className="school">Cornell Tech · Product Studio</span></header>
      <main className="main">
        {storageWarning && <p className="notice" role="alert">{storageWarning}</p>}
        {feedback && <p className="notice success" role="status">{feedback}</p>}
        {view === "dashboard" && <Dashboard data={data} onBrowse={() => navigate("jobs")} onAdd={() => openEditor()} onJob={(id) => navigate("jobs", id)} onRecommendation={(action) => navigate(action.destination, action.jobId)} />}
        {view === "jobs" && (editor ? <>
          <PageHeading title={editor.job ? "Edit job" : "Analyze a job"} detail="Review the qualifications used to calculate your fit." />
          <JobForm job={editor.job} profile={profile} onSave={saveJob} onCancel={() => navigate("jobs", editor.job?.id)} />
        </> : <Jobs data={data} selected={selected} onSelect={setSelected} onAdd={() => openEditor()} onEdit={openEditor} onTrack={trackJob} onTracker={(id) => navigate("tracker", id)} />)}
        {view === "tracker" && <Tracker data={data} selected={selected} onSelect={setSelected} onUpdate={updateApplication} onBrowse={() => navigate("jobs")} />}
        {view === "profile" && <><PageHeading title="My profile" detail={profile.sample ? "This is a sample profile. Enter your own goals and skills to personalize JobPilot." : "Keep your career goals and current skills up to date."} /><ProfileForm profile={profile} onSave={(candidate) => commit({ ...data, profile: candidate }, "Profile saved. Job fit scores are up to date.")} /></>}
      </main>
    </div>
  </div>;
}

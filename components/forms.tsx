import { useState } from "react";
import { extractQualifications, uniqueList } from "@/lib/analysis";
import type { Job, Profile } from "@/lib/models";

export function ProfileForm({ profile, onSave }: { profile: Profile; onSave: (profile: Profile) => void }) {
  return <form className="panel form" onSubmit={(event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name")).trim();
    if (!name) return;
    onSave({ name, target: String(data.get("target")).trim(), location: String(data.get("location")).trim(), skills: uniqueList(String(data.get("skills"))) });
  }}>
    <h2>Candidate details</h2>
    <div className="form-grid">
      <label>Full name<input name="name" defaultValue={profile.name} required pattern=".*\S.*" /></label>
      <label>Target role<input name="target" defaultValue={profile.target} placeholder="Product Analyst" /></label>
    </div>
    <label>Preferred location<input name="location" defaultValue={profile.location} placeholder="New York, NY or Remote" /></label>
    <label>Skills<textarea name="skills" rows={4} defaultValue={profile.skills.join(", ")} placeholder="SQL, Python, User Research" /><small>Separate skills with commas or new lines. Fit scores update when you save.</small></label>
    <button className="button primary" type="submit">Save profile</button>
  </form>;
}

export function JobForm({ job, profile, onSave, onCancel }: { job?: Job; profile: Profile; onSave: (job: Job) => void; onCancel: () => void }) {
  const [description, setDescription] = useState(job?.description ?? "");
  const [qualifications, setQualifications] = useState(job?.qualifications.join(", ") ?? "");
  const [qualificationsEdited, setQualificationsEdited] = useState(false);
  const [hint, setHint] = useState("");
  return <form className="panel form" onSubmit={(event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const title = String(data.get("title")).trim();
    const company = String(data.get("company")).trim();
    if (!title || !company || !description.trim()) return;
    onSave({
      id: job?.id ?? crypto.randomUUID(), title, company, location: String(data.get("location")).trim(),
      description: description.trim(), sample: job?.sample ?? false,
      qualifications: !job && !qualificationsEdited ? extractQualifications(description, profile.skills) : uniqueList(qualifications),
    });
  }}>
    <h2>{job ? "Edit job" : "Add a job description"}</h2>
    <div className="form-grid">
      <label>Job title<input name="title" defaultValue={job?.title} required pattern=".*\S.*" /></label>
      <label>Company<input name="company" defaultValue={job?.company} required pattern=".*\S.*" /></label>
    </div>
    <label>Location<input name="location" defaultValue={job?.location} placeholder="Remote" /></label>
    <label>Job description<textarea required rows={5} value={description} onChange={(event) => setDescription(event.target.value)} /></label>
    <div>
      <label>Qualifications<textarea value={qualifications} onChange={(event) => { setQualifications(event.target.value); setQualificationsEdited(true); }} rows={3} placeholder="SQL, Tableau, Stakeholder Communication" /></label>
      <button type="button" className="button secondary" disabled={!description.trim()} onClick={() => {
        const detected = extractQualifications(description, profile.skills);
        setQualificationsEdited(true);
        setQualifications(uniqueList([qualifications, ...detected].join("\n")).join(", "));
        setHint(detected.length ? "Detected qualifications added. Review the list before saving." : "No known skills detected. Enter qualifications manually.");
      }}>Detect qualifications</button>
      <small className="form-hint" role="status">{hint || "Enter qualifications separated by commas or new lines, or detect known skills from the description."}</small>
    </div>
    <div className="row wrap"><button type="submit" className="button primary">{job ? "Save changes" : "Add and analyze"}</button><button type="button" className="button secondary" onClick={onCancel}>Cancel</button></div>
  </form>;
}

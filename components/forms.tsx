import { useState } from "react";
import { MapPin, Pencil, Plus, X } from "lucide-react";
import { extractQualifications, uniqueList } from "@/lib/analysis";
import { arrangements, type Job, type Profile } from "@/lib/models";
import { initials, PageHeading } from "./ui";

export function ProfileForm({ profile, onSave }: { profile: Profile; onSave: (profile: Profile) => void }) {
  const [editing, setEditing] = useState(false);
  return <>
    <PageHeading title="My profile" detail="Your career direction and the skills you bring to it."
      action={!editing && <button className="button secondary" onClick={() => setEditing(true)}><Pencil size={15} /> Edit profile</button>} />
    <section className="profile-hero panel" aria-label="Profile summary">
      <span className="avatar profile-avatar" aria-hidden>{initials(profile.name)}</span>
      <div><h2>{profile.name}</h2><p>{profile.target || "Target role unspecified"}</p>
        <p className="profile-location"><MapPin size={16} />{profile.location || "Preferred location unspecified"}</p>
        {profile.sample && <span className="sample-label">Sample profile</span>}
      </div>
    </section>
    {editing ? <ProfileEditor profile={profile} onCancel={() => setEditing(false)} onSave={(next) => { onSave(next); setEditing(false); }} />
      : <>
        {profile.summary && <section className="panel profile-section"><h2>Summary</h2><p className="profile-summary-text">{profile.summary}</p></section>}
        {profile.experience && profile.experience.length > 0 && <section className="panel profile-section">
          <h2>Experience</h2>
          <ul className="experience-list">{profile.experience.map((exp, i) => <li key={i} className="experience-item">
            <div className="experience-meta">
              <span className="experience-role">{exp.role} · {exp.company}</span>
              <span className="experience-period">{exp.period}</span>
            </div>
            <p className="experience-desc">{exp.description}</p>
          </li>)}</ul>
        </section>}
        {profile.education && profile.education.length > 0 && <section className="panel profile-section">
          <h2>Education</h2>
          <ul className="education-list">{profile.education.map((edu, i) => <li key={i} className="education-item">
            <span className="education-degree">{edu.degree} · {edu.school}</span>
            <span className="education-year">{edu.year}</span>
          </li>)}</ul>
        </section>}
        <section className="panel profile-skills">
          <h2>Skills</h2><p>JobPilot compares these skills with the qualifications listed for each role.</p>
          {profile.skills.length ? <ul className="skill-list">{profile.skills.map((skill) => <li className="skill" key={skill}>{skill}</li>)}</ul> : <p>Add skills you can demonstrate to see where you align with a role.</p>}
        </section>
      </>}
  </>;
}

function ProfileEditor({ profile, onCancel, onSave }: { profile: Profile; onCancel: () => void; onSave: (profile: Profile) => void }) {
  const [skills, setSkills] = useState(profile.skills);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const [skillMessage, setSkillMessage] = useState("");
  function addSkills() {
    if (!draft.trim()) return;
    const next = uniqueList([...skills, draft].join("\n"));
    setSkillMessage(next.length > skills.length ? "Skills added to draft." : "These skills are already listed.");
    setSkills(next);
    setDraft("");
  }
  return <form className="panel form" onSubmit={(event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name")).trim();
    if (!name) { setError("Enter your name to save the profile."); return; }
    onSave({ name, target: String(data.get("target")).trim(), location: String(data.get("location")).trim(), skills: uniqueList([...skills, draft].join("\n")) });
  }}>
    <h2>Career details</h2>
    <div className="form-grid">
      <label>Full name<input name="name" defaultValue={profile.name} required autoComplete="name" /></label>
      <label>Target role<input name="target" defaultValue={profile.target} placeholder="Product Analyst" /></label>
    </div>
    <label>Preferred location<input name="location" defaultValue={profile.location} placeholder="New York, NY or Remote" /></label>
    <div className="skill-editor">
      <label htmlFor="skill-draft">Skills</label>
      {skills.length > 0 && <ul className="skill-list">{skills.map((skill) => <li key={skill}><button type="button" className="skill editable-skill" aria-label={`Remove ${skill}`} onClick={() => {
        setSkills(skills.filter((item) => item !== skill));
        setSkillMessage(`${skill} removed from draft.`);
      }}>{skill}<X size={14} /></button></li>)}</ul>}
      <div className="skill-input"><input id="skill-draft" value={draft} onChange={(event) => setDraft(event.target.value)} onKeyDown={(event) => {
        if (event.key === "Enter" && !event.nativeEvent.isComposing) { event.preventDefault(); addSkills(); }
      }} placeholder="Add skills, separated by commas" aria-describedby="skill-help" />
      <button type="button" className="button secondary" onClick={addSkills} disabled={!draft.trim()}><Plus size={16} /> Add</button></div>
      <small id="skill-help">Skills are used for qualification matching after you save.</small>
      <span className="sr-only" role="status">{skillMessage}</span>
    </div>
    {error && <p className="notice" role="alert">{error}</p>}
    <div className="row wrap"><button className="button primary" type="submit">Save profile</button><button className="button secondary" type="button" onClick={onCancel}>Cancel</button></div>
  </form>;
}

export function JobForm({ job, profile, onSave, onCancel }: { job?: Job; profile: Profile; onSave: (job: Job) => void; onCancel: () => void }) {
  const [description, setDescription] = useState(job?.description ?? "");
  const [qualifications, setQualifications] = useState(job?.qualifications?.filter((item) => !job.requiredQualifications?.includes(item)).join(", ") ?? "");
  const [qualificationsEdited, setQualificationsEdited] = useState(false);
  const [hint, setHint] = useState("");
  const [error, setError] = useState("");
  return <form className="panel form job-form" onSubmit={(event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const title = String(data.get("title")).trim();
    const company = String(data.get("company")).trim();
    if (!title || !company || !description.trim()) {
      setError("Enter a job title, company and description before saving.");
      return;
    }
    const required = uniqueList(String(data.get("required")));
    const preferred = uniqueList(String(data.get("preferred")));
    const listed = !job && !qualificationsEdited ? extractQualifications(description, profile.skills) : uniqueList(qualifications);
    // Explicit priorities take precedence over extracted or unclassified qualifications.
    const classified = uniqueList([...required, ...preferred, ...listed].join("\n"));
    onSave({
      ...job,
      id: job?.id ?? crypto.randomUUID(), title, company, location: String(data.get("location")).trim(),
      description: description.trim(), sample: job?.sample ?? false,
      arrangement: arrangements.find((value) => value === data.get("arrangement")),
      qualifications: classified.filter((item) => required.includes(item) || !preferred.includes(item)),
      requiredQualifications: required,
      preferredQualifications: classified.filter((item) => preferred.includes(item) && !required.includes(item)),
    });
  }}>
    <fieldset>
      <legend>Opportunity details</legend>
      <div className="form-grid">
        <label>Job title<input name="title" defaultValue={job?.title} required /></label>
        <label>Company<input name="company" defaultValue={job?.company} required /></label>
        <label>Location<input name="location" defaultValue={job?.location} placeholder="City or region" /></label>
        <label>Work arrangement<select name="arrangement" defaultValue={job?.arrangement ?? ""}><option value="">Unspecified</option>{arrangements.map((value) => <option key={value}>{value}</option>)}</select></label>
      </div>
      <label>Job description<textarea required rows={6} value={description} onChange={(event) => setDescription(event.target.value)} placeholder="Paste the description from the listing." /></label>
    </fieldset>
    <fieldset>
      <legend>Qualifications</legend>
      <p>Use the employer’s wording to mark required and preferred qualifications. Separate entries with commas or new lines.</p>
      <label>Listed qualifications with unclear priority<textarea value={qualifications} onChange={(event) => { setQualifications(event.target.value); setQualificationsEdited(true); }} rows={3} placeholder="SQL, Tableau, Stakeholder Communication" /></label>
      <div className="row wrap"><button type="button" className="button secondary" disabled={!description.trim()} onClick={() => {
        const detected = extractQualifications(description, profile.skills);
        setQualificationsEdited(true);
        setQualifications(uniqueList([qualifications, ...detected].join("\n")).join(", "));
        setHint(detected.length ? "Detected skills added. Review the list before saving." : "No known skills detected. Add qualifications from the listing.");
      }}>Detect qualifications</button><small role="status">{hint || "JobPilot checks for known terms in the description."}</small></div>
      <div className="form-grid">
        <label>Required qualifications<textarea name="required" rows={2} defaultValue={job?.requiredQualifications?.join(", ")} /></label>
        <label>Preferred qualifications<textarea name="preferred" rows={2} defaultValue={job?.preferredQualifications?.join(", ")} /></label>
      </div>
    </fieldset>
    {error && <p className="notice" role="alert">{error}</p>}
    <div className="row wrap"><button type="submit" className="button primary">{job ? "Save changes" : "Add and analyze"}</button><button type="button" className="button secondary" onClick={onCancel}>Cancel</button></div>
  </form>;
}

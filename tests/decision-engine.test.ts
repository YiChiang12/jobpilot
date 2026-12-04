import assert from "node:assert/strict";
import { test } from "node:test";
import { getNextSteps, recommend } from "../lib/actions";
import type { StoredAnalysis } from "../lib/ai";
import { analyzeFit } from "../lib/analysis";
import { confirmEmail, updateApplication } from "../lib/applications";
import type { Application, Job, Workspace } from "../lib/models";
import { rankJobs, rankingExplanation, relevantHistory } from "../lib/ranking";
import { sampleEmails, sampleWorkspace } from "../lib/sample";
import { readWorkspace, resetDemoWorkspace, writeWorkspace } from "../lib/storage";

const now = Date.UTC(2026, 11, 3);
const makeJob = (id: string, title = "Data Analyst"): Job =>
  ({ id, title, company: id, location: "", description: "", sample: false });
const profile = { name: "Candidate", skills: ["Structured Query Language"], location: "", target: "" };
const makeApplication = (jobId: string, status: Application["status"]): Application =>
  ({ jobId, status, updatedAt: new Date(now).toISOString(), notes: "" });
const target = { ...makeJob("target", "Junior Data Analyst"), requiredQualifications: ["SQL"], preferredQualifications: ["Python"] };
const comparable = { ...makeJob("prior", "Associate Data Analyst"), archived: true };
const makeWorkspace = (status?: Application["status"]): Workspace => ({
  profile, jobs: [target, comparable], applications: status ? [makeApplication(comparable.id, status)] : [],
});
const score = (workspace: Workspace) => rankJobs(workspace, "history")[0];

test("skill changes and aliases recalculate fit and remove duplicate qualifications", () => {
  const job = { ...target, requiredQualifications: ["SQL", "structured query language"], preferredQualifications: ["SQL", "Python"] };
  assert.equal(analyzeFit(profile, job).score, 80);
  const fit = analyzeFit({ ...profile, skills: [...profile.skills, "python"] }, job);
  assert.equal(fit.score, 100);
  assert.deepEqual(fit.requirements.matched, ["SQL"]);
  assert.deepEqual(fit.preferences.matched, ["Python"]);
});

test("required and preferred weights are configurable and redistribute for one category", () => {
  const pythonOnly = { ...profile, skills: ["Python"] };
  assert.equal(analyzeFit(pythonOnly, target).score, 20);
  assert.deepEqual(analyzeFit(pythonOnly, target).requirements.gaps, ["SQL"]);
  assert.equal(analyzeFit(pythonOnly, target, { required: 0.6, preferred: 0.4 }).score, 40);
  assert.equal(analyzeFit(profile, { ...target, preferredQualifications: [] }).score, 100);
  assert.equal(analyzeFit(pythonOnly, { ...target, requiredQualifications: [] }).score, 100);
});

test("legacy unclassified skills score by coverage and missing qualifications stay unscored", () => {
  assert.equal(analyzeFit(profile, { ...makeJob("legacy"), qualifications: ["SQL", "Python"] }).score, 50);
  const workspace = makeWorkspace("Rejected");
  workspace.jobs[0] = makeJob("empty", "Data Analyst");
  assert.equal(score(workspace).score, null);
});

test("cold start and pending or ambiguous statuses fall back to profile fit", () => {
  for (const status of [undefined, "Applied", "Saved", "Closed"] as const) {
    const entry = score(makeWorkspace(status));
    assert.equal(entry.history.known, 0);
    assert.equal(entry.weight, 0);
    assert.equal(entry.score, 80);
  }
});

test("sparse outcomes influence history mode using smoothing and confidence weighting", () => {
  const unsuccessful = makeWorkspace("Rejected");
  const rejection = score(unsuccessful);
  const interview = score(makeWorkspace("Interviewing"));
  assert.equal(rejection.weight.toFixed(2), "0.05");
  assert.equal(rejection.signal.toFixed(2), "33.33");
  assert.equal(rejection.score?.toFixed(2), "77.67");
  assert.equal(interview.score?.toFixed(2), "79.33");
  assert.equal(rankJobs(unsuccessful, "profile")[0].score, 80);
});

test("level history needs five comparable outcomes and omits unrelated roles and the target itself", () => {
  const workspace = makeWorkspace("Rejected");
  const jobs = [
    ...Array.from({ length: 4 }, (_, i) => makeJob(`early-${i}`, "Junior Data Analyst")),
    makeJob("senior", "Senior Data Analyst"),
    makeJob("other", "Marketing Analyst"),
  ];
  workspace.jobs.push(...jobs);
  workspace.applications.push(makeApplication(target.id, "Rejected"), ...jobs.map((job) => makeApplication(job.id, "Offer")));
  assert.deepEqual(relevantHistory(workspace, target), { group: "Analytics · early career", known: 5, successful: 4 });
  workspace.applications.pop();
  workspace.applications = workspace.applications.filter(({ jobId }) => jobId !== "early-0");
  assert.deepEqual(relevantHistory(workspace, target), { group: "Analytics", known: 5, successful: 4 });
});

test("manual status changes update next actions and preserve a recorded interview milestone", () => {
  const workspace = makeWorkspace();
  workspace.applications.push(makeApplication(target.id, "Saved"));
  const steps = (data: Workspace, at = now) => getNextSteps(data, target, data.applications[0], at);
  assert.match(steps(workspace)[0].detail, /Python/);
  const applied = updateApplication(workspace, target.id, { status: "Applied" }, now);
  assert.equal(steps(applied)[0].label, "Plan your follow-up");
  assert.equal(steps(applied, now + 7 * 86400000)[0].label, "Consider a follow-up");
  const interviewing = updateApplication(applied, target.id, { status: "Interviewing" }, now);
  assert.match(steps(interviewing)[0].label, /SQL/);
  const rejected = updateApplication(interviewing, target.id, { status: "Rejected" }, now);
  assert.equal(rejected.applications[0].reachedInterview, true);
  assert.equal(relevantHistory(rejected, comparable).successful, 1);
  assert.equal(steps(rejected)[0].label, "Capture what you learned");
  const offer = updateApplication(rejected, target.id, { status: "Offer" }, now);
  assert.match(steps(offer)[0].detail, /response deadline/);
});

test("confirmed Inbox event changes a real demo rank and both recommendation surfaces", () => {
  const workspace = sampleWorkspace(now);
  const event = sampleEmails[0];
  const layers = (data: Workspace, mode: "history" | "profile") => rankJobs(data, mode).find(({ job }) => job.id === "layers")!;
  const before = layers(workspace, "history");
  const updated = confirmEmail(workspace, event, now);
  const after = layers(updated, "history");
  assert.equal(before.score, 80);
  assert.equal(after.score?.toFixed(2), "79.33");
  assert.equal(after.position, before.position + 1);
  assert.match(rankingExplanation(after, "history"), /Moves down/);
  assert.equal(layers(updated, "profile").position, layers(workspace, "profile").position);
  const application = updated.applications.find(({ jobId }) => jobId === event.jobId)!;
  const job = updated.jobs.find(({ id }) => id === event.jobId)!;
  assert.equal(application.status, "Interviewing");
  assert.match(getNextSteps(updated, job, application, now)[0].label, /SQL/);
  assert.notEqual(recommend(workspace, "history", now).jobId, recommend(updated, "history", now).jobId);
  assert.deepEqual(updated.confirmedEmailIds, [event.id]);
  assert.equal(confirmEmail(updated, event, now + 1), updated);
  const missing = makeWorkspace();
  assert.equal(confirmEmail(missing, event, now), missing);
});

test("legacy localStorage records round-trip and an explicit reset keeps a backup", (t) => {
  const key = "jobpilot.workspace.v1";
  const legacy = { profile, jobs: [{ ...makeJob("legacy"), qualifications: ["SQL"] }], applications: [makeApplication("legacy", "Applied")] };
  const raw = JSON.stringify(legacy);
  const storage = new Map([[key, raw]]);
  const original = Object.getOwnPropertyDescriptor(globalThis, "localStorage");
  Object.defineProperty(globalThis, "localStorage", { configurable: true, value: {
    getItem: (id: string) => storage.get(id) ?? null,
    setItem: (id: string, value: string) => storage.set(id, value),
  } });
  t.after(() => {
    if (original) Object.defineProperty(globalThis, "localStorage", original);
    else Reflect.deleteProperty(globalThis, "localStorage");
  });
  assert.deepEqual(readWorkspace(), legacy);
  writeWorkspace(readWorkspace());
  assert.equal(storage.get(key), raw);
  resetDemoWorkspace(now);
  assert.equal(storage.get(`${key}.backup.${now}`), raw);
  assert.equal(readWorkspace().profile.name, "Alex Morgan");
  storage.set(key, "broken JSON");
  assert.throws(() => writeWorkspace(legacy));
  assert.equal(storage.get(key), "broken JSON");
  resetDemoWorkspace(now);
  assert.equal(storage.get(`${key}.backup.${now}.1`), "broken JSON");
});

test("AI next steps replace rule-based steps for analyzed roles and keep a due follow-up first", () => {
  const analysis: StoredAnalysis = {
    score: 70, summary: "", matched: [], gaps: [], key: "k", createdAt: "",
    nextSteps: {
      Saved: [{ type: "learn", label: "AI saved step", detail: "" }],
      Applied: [{ type: "prepare", label: "AI applied step", detail: "" }],
      Interviewing: [],
    },
  };
  const workspace: Workspace = { ...makeWorkspace(), analyses: { [target.id]: analysis } };
  const labels = (job: Job, status: Application["status"], at = now) =>
    getNextSteps(workspace, job, makeApplication(job.id, status), at).map(({ label }) => label);

  assert.deepEqual(labels(target, "Saved"), ["AI saved step"]);
  assert.deepEqual(labels(target, "Applied"), ["AI applied step"]);
  assert.deepEqual(labels(target, "Applied", now + 8 * 86400000), ["Consider a follow-up", "AI applied step"]);
  // An empty AI list, later stages, and roles without an analysis keep the rule-based steps.
  assert.deepEqual(labels(target, "Interviewing"), getNextSteps(makeWorkspace(), target, makeApplication(target.id, "Interviewing"), now).map(({ label }) => label));
  assert.deepEqual(labels(target, "Offer"), ["Review offer terms"]);
  assert.deepEqual(labels(comparable, "Saved"), ["Check the listing for qualifications"]);
});

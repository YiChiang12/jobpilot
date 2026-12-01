import type { Workspace } from "./models";
import { sampleWorkspace } from "./sample";

const key = "jobpilot.workspace.v1";

export function readWorkspace(): Workspace {
  const stored = localStorage.getItem(key);
  if (!stored) return sampleWorkspace();
  const data = JSON.parse(stored) as Workspace;
  if (!data.profile || !Array.isArray(data.profile.skills) || !Array.isArray(data.jobs) || !Array.isArray(data.applications)) {
    throw new Error("Invalid workspace");
  }
  return data;
}

export function writeWorkspace(data: Workspace) {
  localStorage.setItem(key, JSON.stringify(data));
}

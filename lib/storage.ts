import type { Workspace } from "./models";
import { sampleWorkspace } from "./sample";

const key = "jobpilot.workspace.v1";

function parseWorkspace(raw: string): Workspace {
  const data = JSON.parse(raw) as Workspace | null;
  if (!data?.profile || !Array.isArray(data.profile.skills) || !Array.isArray(data.jobs) || !Array.isArray(data.applications)) {
    throw new Error("Invalid workspace");
  }
  return data;
}

export function readWorkspace(): Workspace {
  const stored = localStorage.getItem(key);
  return stored === null ? sampleWorkspace() : parseWorkspace(stored);
}

export function writeWorkspace(data: Workspace) {
  const stored = localStorage.getItem(key);
  if (stored !== null) parseWorkspace(stored);
  localStorage.setItem(key, JSON.stringify(data));
}

export function resetDemoWorkspace(now = Date.now()): Workspace {
  const demo = sampleWorkspace(now);
  const stored = localStorage.getItem(key);
  if (stored !== null) {
    const prefix = `${key}.backup.${now}`;
    let backupKey = prefix;
    for (let suffix = 1; localStorage.getItem(backupKey) !== null; suffix++) backupKey = `${prefix}.${suffix}`;
    localStorage.setItem(backupKey, stored);
  }
  localStorage.setItem(key, JSON.stringify(demo));
  return demo;
}

import type { NextStep } from "./actions";
import type { Job, Profile, Status } from "./models";

// Statuses that get AI-generated next steps. Later stages keep the rule-based text.
export const stepStatuses = ["Saved", "Applied", "Interviewing"] as const;
export type StepStatus = typeof stepStatuses[number];

export interface AiMatch {
  qualification: string;
  evidence: string;
}

export interface AiGap {
  qualification: string;
  importance: "required" | "preferred" | "unclear";
  suggestion: string;
}

export interface AiAnalysis {
  score: number;
  summary: string;
  matched: AiMatch[];
  gaps: AiGap[];
  nextSteps: Record<StepStatus, NextStep[]>;
}

export interface StoredAnalysis extends AiAnalysis {
  key: string;
  createdAt: string;
}

// Changes whenever the profile or the job content changes, so an old analysis is shown as out of date.
export function analysisKey(profile: Profile, job: Job) {
  const text = JSON.stringify([
    profile.target, profile.summary, profile.skills, profile.experience, profile.education,
    job.title, job.company, job.description, job.qualifications, job.requiredQualifications, job.preferredQualifications,
  ]);
  let hash = 5381;
  for (let i = 0; i < text.length; i++) hash = ((hash << 5) + hash + text.charCodeAt(i)) | 0;
  return (hash >>> 0).toString(36);
}

export async function requestAnalysis(profile: Profile, job: Job): Promise<StoredAnalysis> {
  const response = await fetch("/api/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ profile, job }),
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(body.error ?? "The analysis could not be completed.");
  return { ...(body as AiAnalysis), key: analysisKey(profile, job), createdAt: new Date().toISOString() };
}

export function isStepStatus(status: Status): status is StepStatus {
  return (stepStatuses as readonly string[]).includes(status);
}

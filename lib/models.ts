import type { StoredAnalysis } from "./ai";

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface Education {
  school: string;
  degree: string;
  year: string;
}

export interface Profile {
  sample?: boolean;
  name: string;
  target: string;
  location: string;
  summary?: string;
  skills: string[];
  experience?: Experience[];
  education?: Education[];
}

export const arrangements = ["Remote", "Hybrid", "On-site"] as const;

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  qualifications?: string[];
  arrangement?: typeof arrangements[number];
  requiredQualifications?: string[];
  preferredQualifications?: string[];
  sample: boolean;
  archived?: boolean;
}

export const statuses = ["Saved", "Applied", "Interviewing", "Offer", "Rejected", "Closed"] as const;
export type Status = typeof statuses[number];

export interface Application {
  jobId: string;
  status: Status;
  updatedAt: string;
  notes: string;
  reachedInterview?: boolean;
}

export interface EmailNotification {
  id: string;
  from: string;
  subject: string;
  preview: string;
  jobId: string;
  detectedStatus: Status;
  receivedAt: string;
  applied: boolean;
}

export interface Workspace {
  profile: Profile;
  jobs: Job[];
  applications: Application[];
  confirmedEmailIds?: string[];
  analyses?: Record<string, StoredAnalysis>;
}

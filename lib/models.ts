export interface Profile {
  sample?: boolean;
  name: string;
  target: string;
  location: string;
  skills: string[];
}

export const arrangements = ["Remote", "Hybrid", "On-site"] as const;

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  qualifications: string[];
  arrangement?: typeof arrangements[number];
  requiredQualifications?: string[];
  preferredQualifications?: string[];
  sample: boolean;
}

export const statuses = ["Saved", "Applied", "Interviewing", "Offer", "Rejected", "Closed"] as const;
export type Status = typeof statuses[number];

export interface Application {
  jobId: string;
  status: Status;
  updatedAt: string;
  notes: string;
}

export interface Workspace {
  profile: Profile;
  jobs: Job[];
  applications: Application[];
}

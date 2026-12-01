export interface Profile {
  sample?: boolean;
  name: string;
  target: string;
  location: string;
  skills: string[];
}

export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  qualifications: string[];
  sample: boolean;
}

export const statuses = ["Saved", "Applied", "Interviewing", "Offer", "Closed"] as const;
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

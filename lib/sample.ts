import type { Workspace } from "./models";

export function sampleWorkspace(): Workspace {
  return {
    profile: {
      sample: true, name: "Alex Morgan", target: "Product Analyst", location: "New York, NY",
      skills: ["SQL", "Python", "Data Visualization", "User Research", "Excel"],
    },
    jobs: [
      {
        id: "northstar", title: "Associate Product Analyst", company: "Northstar Labs", location: "New York, NY",
        description: "Help the product team measure adoption, build dashboards, and turn customer behavior into clear recommendations.",
        qualifications: ["SQL", "Python", "Data Visualization", "Excel", "A/B Testing"], sample: true,
      },
      {
        id: "forma", title: "Product Operations Associate", company: "Forma", location: "Remote",
        description: "Support product launches, synthesize feedback, and partner with cross-functional teams to improve product operations.",
        qualifications: ["User Research", "Excel", "Data Visualization", "Project Management"], sample: true,
      },
      {
        id: "layers", title: "Junior Business Analyst", company: "Layers", location: "Brooklyn, NY",
        description: "Translate business questions into analysis and make reporting accessible across the organization.",
        qualifications: ["SQL", "Excel", "Tableau", "Stakeholder Communication"], sample: true,
      },
    ],
    applications: [
      { jobId: "northstar", status: "Saved", updatedAt: new Date().toISOString(), notes: "" },
      { jobId: "forma", status: "Applied", updatedAt: new Date().toISOString(), notes: "" },
    ],
  };
}

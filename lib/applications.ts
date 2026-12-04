import type { Application, EmailNotification, Workspace } from "./models";

export type ApplicationUpdate = Partial<Pick<Application, "status" | "notes">>;

export function updateApplication(workspace: Workspace, jobId: string, update: ApplicationUpdate, now = Date.now()): Workspace {
  return {
    ...workspace,
    applications: workspace.applications.map((entry) => {
      if (entry.jobId !== jobId) return entry;
      if (!update.status || update.status === entry.status) return { ...entry, ...update };
      const reached = (status: Application["status"]) => status === "Interviewing" || status === "Offer";
      return {
        ...entry, ...update,
        updatedAt: new Date(now).toISOString(),
        reachedInterview: update.status !== "Saved" && update.status !== "Applied"
          && Boolean(entry.reachedInterview || reached(entry.status) || reached(update.status)),
      };
    }),
  };
}

export function confirmEmail(workspace: Workspace, notification: EmailNotification, now = Date.now()) {
  const confirmed = workspace.confirmedEmailIds ?? [];
  if (notification.applied || confirmed.includes(notification.id) ||
      !workspace.applications.some(({ jobId }) => jobId === notification.jobId)) return workspace;
  return {
    ...updateApplication(workspace, notification.jobId, { status: notification.detectedStatus }, now),
    confirmedEmailIds: [...confirmed, notification.id],
  };
}

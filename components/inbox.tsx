"use client";

import { Check, Mail } from "lucide-react";
import type { EmailNotification, Status } from "@/lib/models";
import { PageHeading } from "./ui";

const timeAgo = (iso: string) => {
  const diff = Date.now() - Date.parse(iso);
  const days = Math.floor(diff / 86400000);
  if (days === 0) return "today";
  if (days === 1) return "yesterday";
  return `${days} days ago`;
};

const detectedLabel: Partial<Record<Status, string>> = {
  Interviewing: "Interview invite detected",
  Rejected: "Rejection detected",
  Offer: "Offer letter detected",
};

export function Inbox({ emails, onUpdateStatus, onApplication }: {
  emails: EmailNotification[];
  onApplication: (id: string) => void;
  onUpdateStatus: (notification: EmailNotification) => void;
}) {
  const pending = emails.filter((email) => !email.applied);
  const done = emails.filter((email) => email.applied);

  return <>
    <PageHeading title="Inbox" detail="This demo Inbox uses simulated email events. Confirm an event to update your application tracker." />
    <div className="inbox-connected">
      <span className="gmail-badge"><span className="gmail-dot" />Simulated demo Inbox</span>
      <p className="fine">{pending.length} suggested updates need your attention</p>
    </div>
    {!emails.length && <p className="fine">Simulated events appear for tracked demo jobs.</p>}
    {pending.length > 0 && <>
      <h2 className="inbox-section-label">Needs attention</h2>
      <div className="email-list">
        {pending.map((notification) => <article key={notification.id} className="panel email-card">
          <p className="email-from">From: {notification.from} · {timeAgo(notification.receivedAt)}</p>
          <p className="email-subject">{notification.subject}</p>
          <p className="email-preview">{notification.preview}</p>
          <span className="email-detected"><Mail size={13} />{detectedLabel[notification.detectedStatus] ?? notification.detectedStatus}</span>
          <div className="email-actions">
            <button className="button primary" onClick={() => onUpdateStatus(notification)}>
              Confirm {notification.detectedStatus} status
            </button>
          </div>
        </article>)}
      </div>
    </>}
    {done.length > 0 && <>
      <h2 className="inbox-section-label">Updated</h2>
      <div className="email-list">
        {done.map((notification) => <article key={notification.id} className="panel email-card email-card-done">
          <p className="email-from">From: {notification.from} · {timeAgo(notification.receivedAt)}</p>
          <p className="email-subject">{notification.subject}</p>
          <div className="email-actions">
            <span className="email-applied"><Check size={14} />Confirmed {notification.detectedStatus}</span>
            <button className="button secondary" onClick={() => onApplication(notification.jobId)}>View application</button>
          </div>
        </article>)}
      </div>
    </>}
  </>;
}

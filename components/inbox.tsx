"use client";

import { useState } from "react";
import { Check, ExternalLink, Mail } from "lucide-react";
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

export function Inbox({ emails, email, onUpdateStatus }: {
  emails: EmailNotification[];
  email: string;
  onUpdateStatus: (notification: EmailNotification) => void;
}) {
  const [applied, setApplied] = useState<Set<string>>(
    new Set(emails.filter((e) => e.applied).map((e) => e.id))
  );

  function apply(notification: EmailNotification) {
    onUpdateStatus(notification);
    setApplied((prev) => new Set([...prev, notification.id]));
  }

  const pending = emails.filter((e) => !applied.has(e.id));
  const done = emails.filter((e) => applied.has(e.id));

  return <>
    <PageHeading title="Inbox" detail="JobPilot scans your Gmail for application updates and suggests status changes automatically." />
    <div className="inbox-connected">
      <span className="gmail-badge"><span className="gmail-dot" />Connected · {email}</span>
      <p className="fine">{emails.length} updates detected in the last 7 days · {pending.length} need your attention</p>
    </div>
    {pending.length > 0 && <>
      <h2 className="inbox-section-label">Needs attention</h2>
      <div className="email-list">
        {pending.map((notification) => <article key={notification.id} className="panel email-card">
          <p className="email-from">From: {notification.from} · {timeAgo(notification.receivedAt)}</p>
          <p className="email-subject">{notification.subject}</p>
          <p className="email-preview">{notification.preview}</p>
          <span className="email-detected"><Mail size={13} />{detectedLabel[notification.detectedStatus] ?? notification.detectedStatus}</span>
          <div className="email-actions">
            <button className="button primary" onClick={() => apply(notification)}>
              Update status to {notification.detectedStatus}
            </button>
            <a className="button secondary" href={`mailto:${notification.from}`} target="_blank" rel="noreferrer">
              <ExternalLink size={14} /> Open email
            </a>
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
            <span className="email-applied"><Check size={14} />Status updated to {notification.detectedStatus}</span>
          </div>
        </article>)}
      </div>
    </>}
  </>;
}

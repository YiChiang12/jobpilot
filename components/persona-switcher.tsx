"use client";

import { X } from "lucide-react";
import { personas, type Persona } from "@/lib/personas";
import { initials } from "./ui";

export function PersonaSwitcher({ current, onSwitch, onClose }: {
  current: string;
  onSwitch: (persona: Persona) => void;
  onClose: () => void;
}) {
  return <div className="persona-overlay" role="dialog" aria-modal="true" aria-label="Switch candidate profile">
    <div className="persona-panel">
      <div className="persona-panel-header">
        <div>
          <h2>Demo profiles</h2>
          <p>Switch between candidate personas to explore JobPilot across industries.</p>
        </div>
        <button className="persona-close" onClick={onClose} aria-label="Close"><X size={20} /></button>
      </div>
      <div className="persona-grid">
        {personas.map((persona) => {
          const { profile } = persona.workspace;
          const active = persona.id === current;
          return <button
            key={persona.id}
            className={`persona-card${active ? " active" : ""}`}
            style={{ "--persona-color": persona.color } as React.CSSProperties}
            onClick={() => { if (!active) onSwitch(persona); onClose(); }}
            aria-current={active ? "true" : undefined}
          >
            <span className="persona-avatar" aria-hidden>{initials(profile.name)}</span>
            <span className="persona-info">
              <strong className="persona-name">{profile.name}</strong>
              <span className="persona-target">{profile.target}</span>
              <span className="persona-industry">{persona.industry}</span>
            </span>
            {active && <span className="persona-active-badge">Current</span>}
          </button>;
        })}
      </div>
    </div>
  </div>;
}

"use client";

import { useState } from "react";
import { Check, Minus, RefreshCw, Sparkles } from "lucide-react";
import { analysisKey, requestAnalysis, type StoredAnalysis } from "@/lib/ai";
import type { Job, Profile } from "@/lib/models";

export function AiFit({ job, profile, analysis, onAnalyzed }: {
  job: Job; profile: Profile; analysis?: StoredAnalysis; onAnalyzed: (analysis: StoredAnalysis) => void;
}) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const stale = analysis && analysis.key !== analysisKey(profile, job);

  async function run() {
    setLoading(true);
    setError("");
    try {
      onAnalyzed(await requestAnalysis(profile, job));
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "The analysis could not be completed.");
    } finally {
      setLoading(false);
    }
  }

  return <section className="ai-fit" aria-label="AI fit analysis" aria-busy={loading}>
    <div className="fit-overview">
      <div>
        <h3><Sparkles size={17} aria-hidden /> AI fit analysis</h3>
        <p>{analysis ? analysis.summary : "Reads the full description and your experience, not just skill keywords."}</p>
      </div>
      {analysis && <strong className="fit-number">{analysis.score}<span>%</span></strong>}
    </div>
    {stale && <p className="fine">Your profile or this job changed since this analysis. Run it again to update.</p>}
    {error && <p className="notice" role="alert">{error}</p>}
    <button className="button secondary" onClick={run} disabled={loading}>
      {loading ? "Analyzing…" : analysis ? <><RefreshCw size={15} /> Analyze again</> : <><Sparkles size={15} /> Analyze with AI</>}
    </button>
    {analysis && <div className="evidence-grid">
      <div>
        <h4><Check size={16} /> Evidence you have</h4>
        {analysis.matched.length ? <ul>{analysis.matched.map((item) => <li key={item.qualification}><span><strong>{item.qualification}</strong> — {item.evidence}</span></li>)}</ul> : <p>No clear matches found.</p>}
      </div>
      <div>
        <h4><Minus size={16} /> Gaps to address</h4>
        {analysis.gaps.length ? <ul>{analysis.gaps.map((item) => <li key={item.qualification}><span><strong>{item.qualification}</strong> <small>{item.importance}</small> — {item.suggestion}</span></li>)}</ul> : <p>No gaps found.</p>}
      </div>
    </div>}
  </section>;
}

# JobPilot

![JobPilot. Make your next move count. Cornell Tech Product Studio, Team 105.](docs/assets/jobpilot-banner.svg)

JobPilot helps early-career job seekers decide which roles are worth pursuing and what to do next. Compare the evidence in your profile with a job’s qualifications, shortlist opportunities, and keep your next action tied to application progress.

![Next.js 16, React 19, TypeScript 5, Tailwind CSS 4, and browser local storage](docs/assets/technology.svg)

## Inside the workspace

[![JobPilot dashboard with a personalized next action, recommended roles, and application progress](docs/screenshots/dashboard.png)](docs/screenshots/dashboard.png)

*All screenshots show the built-in sample workspace with fictional roles.*

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>Discover Jobs</strong><br>
      Search the local catalog, filter by arrangement, or paste a listing you found.<br><br>
      <a href="docs/screenshots/discover-jobs.png"><img src="docs/screenshots/discover-jobs.png" alt="Discovery list and selected sample opportunity" width="100%"></a>
    </td>
    <td width="50%" valign="top">
      <strong>Job Fit Analysis</strong><br>
      See which qualifications appear in your profile, what to verify, and which strengths to highlight.<br><br>
      <a href="docs/screenshots/job-fit-analysis.png"><img src="docs/screenshots/job-fit-analysis.png" alt="Qualification alignment showing matched skills and a gap for a sample role" width="100%"></a>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>Applications</strong><br>
      Update stages, keep notes, and see a suggested next step for each role.<br><br>
      <a href="docs/screenshots/applications.png"><img src="docs/screenshots/applications.png" alt="Sample application pipeline with stage controls and next steps" width="100%"></a>
    </td>
    <td width="50%" valign="top">
      <strong>My Profile</strong><br>
      Keep your target role, location, and skills current as your search evolves.<br><br>
      <a href="docs/screenshots/my-profile.png"><img src="docs/screenshots/my-profile.png" alt="Sample candidate profile with career direction and skill tags" width="100%"></a>
    </td>
  </tr>
</table>

### How JobPilot supports a decision

- **Traceable fit and ranking.** Required and preferred qualification coverage contribute 80% and 20% when both are available. Discover Jobs compares profile-only and history-aware order and explains each adjustment.
- **Prioritization after you apply.** The dashboard considers offers, interviews, and applications that have been at the Applied stage for seven days before recommending another eligible role
- **A shortlist that carries forward.** Saved jobs become tracker entries. Manual stage changes and confirmed simulated Inbox events update the same application record in the browser.

```mermaid
flowchart LR
    profile["Add your skills"] --> discover["Browse or add a role"]
    discover --> fit["Review matches and gaps"]
    fit --> save["Shortlist a role"]
    save --> track["Update stage and notes"]
    track --> action["Review your next action"]
    action --> discover
    action --> track
```

## Architecture

```mermaid
flowchart TB
    route["Next.js App Router · app/page.tsx"] --> shell["React client workspace · components/job-pilot.tsx"]
    shell --> views["Dashboard · Discover Jobs and Fit · Applications · My Profile · Inbox"]
    views --> rules["Fit · lib/analysis.ts · Ranking · lib/ranking.ts · Next actions · lib/actions.ts"]
    views --> changes["Status and Inbox confirmation · lib/applications.ts"]
    changes --> shell
    shell <-->|Load and save| persistence["Persistence adapter · lib/storage.ts"]
    persistence <-->|Versioned JSON| local["Browser localStorage"]
    sample["Fictional starter data · lib/sample.ts"] -->|First launch| persistence
```

The workspace runs in the browser. `lib/models.ts` defines the shared types, and `app/globals.css` holds the Tailwind import and design tokens.

## Local development

Use **Node.js 24** with npm. The project also supports Node.js **20.19+ within 20.x** and **22.13+ within 22.x**.

```sh
npm ci --include=optional
npm run dev
```

Open [localhost:3000](http://localhost:3000). A fresh browser starts with a synthetic candidate, sample jobs, and sample application history. My Profile → Load demo dataset asks for confirmation and keeps a copy of the previous saved workspace under the `jobpilot.workspace.v1.backup.*` localStorage keys. The Inbox uses simulated events and the app runs without external credentials or services.

Run `npm run lint`, `npm run typecheck`, `npm test`, and `npm run build` before review. To serve the production build locally, run `npm start`.

### Optional AI fit analysis

Discover Jobs has an **Analyze with AI** panel that reads the full job description and your profile, cites evidence for each match, suggests how to address gaps, and generates next steps for the Saved, Applied, and Interviewing stages. The app works without it. To turn it on, create `.env.local` in the project root and restart `npm run dev`:

```sh
GEMINI_API_KEY=your-key
```

`ANTHROPIC_API_KEY` works too. The key stays on the server in `app/api/analyze/route.ts`, and results are stored with the workspace in the browser. Optional settings: `AI_PROVIDER` (`gemini` or `claude`), `GEMINI_MODEL`, `GEMINI_FALLBACK_MODEL`, and `ANTHROPIC_MODEL`. Ranking and the fit percentage in lists still use the deterministic score.

On Apple Silicon, `node -p process.arch` should print `arm64` when running natively. After switching Node architectures, rerun `npm ci --include=optional` to restore the matching native packages. If a stale build still reports a missing module, stop Next.js, remove the generated `.next` directory, and restart.

## MVP boundaries and roadmap

| Today | Future exploration |
| --- | --- |
| Discovery covers sample roles and listings you enter manually. | Import listings from a URL and let users confirm extracted details. |
| Fit uses deterministic skill matching and a small alias dictionary. Fit percentages describe qualification coverage. | Recognize more equivalent skills and show where extraction is uncertain. |
| Progress relies on stages and notes in one browser. | Explore optional sync, export, and user-defined follow-up dates. |


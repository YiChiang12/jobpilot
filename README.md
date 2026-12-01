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

- **Traceable fit.** Alignment shows the share of listed qualifications matched to your saved skills. Preferred qualifications are assessed separately. Roles without scored qualifications remain unscored.
- **Prioritization after you apply.** The dashboard considers offers, interviews, and applications that have been at the Applied stage for seven days before recommending another eligible role.
- **A shortlist that carries forward.** Saved jobs become tracker entries. Updates to stages and notes stay with the role in the same browser.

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
    shell --> views["Dashboard · Discover Jobs and Fit · Applications · My Profile"]
    views --> rules["Qualification detection, fit scoring, and next-action rules · lib/analysis.ts"]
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

Open [localhost:3000](http://localhost:3000). A fresh browser profile starts with a sample candidate and three fictional jobs. The app needs no credentials, API keys, or database.

Run `npm run lint`, `npm run typecheck`, and `npm run build` before review. To serve the production build locally, run `npm start`.

On Apple Silicon, `node -p process.arch` should print `arm64` when running natively. After switching Node architectures, rerun `npm ci --include=optional` to restore the matching native packages. If a stale build still reports a missing module, stop Next.js, remove the generated `.next` directory, and restart.

## Working as a team

Create a feature branch from current `main`, run the checks above, push with `git push -u origin HEAD`, and open a pull request targeting `main`. Describe how you verified the change and request a teammate’s review.

```sh
git switch main
git pull --ff-only
git switch -c feature/short-description
```

## MVP boundaries and roadmap

| Today | Future exploration |
| --- | --- |
| Discovery covers sample roles and listings you enter manually. | Import listings from a URL and let users confirm extracted details. |
| Fit uses deterministic skill matching and a small alias dictionary. Fit percentages describe qualification coverage. | Recognize more equivalent skills and show where extraction is uncertain. |
| Progress relies on stages and notes in one browser. | Explore optional sync, export, and user-defined follow-up dates. |

Built by **Cornell Tech Product Studio · Team 105**.

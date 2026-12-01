# JobPilot

JobPilot is a Cornell Tech Product Studio MVP for early-career job seekers. Compare role qualifications with your skills, prioritize applications, and manage your job search from one workspace.

## Local setup

Use Node.js 24 and npm. Node.js 20.19+ and 22.13+ are also supported.

```sh
npm ci --include=optional
npm run dev
```

Open http://localhost:3000. The first launch seeds a sample candidate and three fictional jobs. Sample listings and their tracker entries carry a **Sample** label. Profile, jobs, and applications are saved in local storage for that browser and origin.

## Workflows

- **My Profile** updates the candidate's name, career target, preferred location, and skills.
- **Discover Jobs** searches the local catalog by title, company, location, or qualification. Add a job by pasting its description, then review detected qualifications or enter the list manually.
- **Job fit** is the percentage of listed qualifications matched, with case-insensitive comparison and a small alias dictionary. Jobs without listed qualifications remain unscored.
- **Applications** tracks saved roles through Saved, Applied, Interviewing, Offer, and Closed. Open an entry to add notes.
- **Dashboard** ranks jobs by fit and recommends an action based on offers, interviews, applications awaiting a follow-up for seven days, profile completeness, and eligible job matches.

## Checks and production

```sh
npm run lint
npm run typecheck
npm run build
npm start
```

### Native dependencies

Use a Node binary that matches your development environment. On Apple Silicon, `node -p process.arch` should print `arm64` when running natively. On Windows, use the Node build for your machine's architecture.

After switching Node architectures, rerun `npm ci --include=optional` to reinstall native dependencies from the existing lockfile. If Next.js still reports a missing native module after the reinstall, stop the dev server, delete the generated `.next` directory, and restart it.

## Architecture

- `app/` holds the App Router entry point, layout, and Tailwind styles.
- `components/` holds the workspace shell, screens, forms, and shared UI.
- `lib/models.ts` defines the data model.
- `lib/analysis.ts` contains qualification detection, fit scoring, and recommendation rules. These functions are independent of React and browser storage. The qualification and recommendation functions are integration points for future AI services.
- `lib/storage.ts` handles versioned local persistence, with demo content defined in `lib/sample.ts`.

No credentials, database, or external services are required to run the application.

## Team workflow

Create a feature branch from an up-to-date `main` before starting work.

```sh
git switch main
git pull --ff-only
git switch -c feature/short-description
```

Run `npm run lint`, `npm run typecheck`, and `npm run build` before opening a pull request. Push your branch with `git push -u origin HEAD`, then open a pull request targeting `main`. Describe what changed and how you verified it, and request a teammate's review. Keep credentials and real candidate data out of commits, screenshots, and pull requests.

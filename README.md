# nischOS

A desktop-inspired personal portfolio built with React, TypeScript, Vite and CSS.

Projects, notes, and profile information open as movable desktop windows. The interface includes desktop shortcuts, a dock, responsive window positioning, Markdown note rendering, and local content.

## Entry experience

New browser sessions begin on a macOS-inspired nischOS lock screen. Unlocking is an experiential gateway rather than authentication: successful entry is stored in `sessionStorage`, so reloads in the same tab return directly to the desktop.

On fine-pointer devices, a lightweight WebGL surface bends the lock-screen grid around the mouse and idles as soon as its ripples settle. Touch devices, reduced-motion preferences, and browsers without WebGL keep the static CSS grid. The effect is unmounted after unlocking; the desktop uses its own static wallpaper grid.

Unlocking starts preparing the desktop and loading content immediately, behind a
300 ms progress animation and 360 ms reveal. Reduced-motion users enter directly.

Window readers and note bodies show a compact spinner with status text only when
loading takes longer than 180 ms. Content appears as soon as it is ready, and
reduced-motion users see a static indicator.

## Sharing a window

Open a project, note or About section and copy the address bar. For example,
`#/projects/workout-board`, `#/selected-work`, `#/notes/welcome-to-nischos` and
`#/about/contact` open directly, even in a new tab. The homepage still shows
the lock screen on a first visit. Hash links work under the Pages base path
without server redirects.

Back and Forward navigate between desktop views. Refreshing or sharing restores
the active window and selected note or section. Other windows, positions, scroll
offsets and individual image or value selections are local to the current view.

## Local setup

Use Node.js 22.x (22.13 or newer), 24.x, or 26+ (Node 24 is validated locally). The test tools
no longer support Node 20. Node 26 type definitions are used for build tooling;
avoid introducing newer Node APIs without checking the supported runtimes.

```bash
npm install
npm run dev
```

The site runs at `http://localhost:5173/` by default.

## Publishing

No database setup is required. The menu bar drive icon indicates that this build
uses local content. Opening a reader can still require a connection to Pages.

### Notes

Add one finished Markdown file under `content/notes/`. The filename becomes the
permanent link. For example, `building-still.md` opens at `#/notes/building-still`.
Keep drafts outside this folder. Every file here is published.

```markdown
---
title: Building Still
date: "2026-12-12"
folder: Build Logs
pinned: false
---
Start the article here.
```

Only title and date are required. Folder defaults to Notes and pinning defaults to
false. Use lowercase letters, digits and hyphens in filenames. Pinned notes come
first, then newest dates. The build creates the index and splits each body into a
separate file loaded when its reader opens. Keep images under `public/note-media/`
and use paths such as `![Library grid](/note-media/library.png)`.

Run `npm run check`, commit the note and any images, then merge into `master`
to deploy through GitHub Pages. Test the shared URL after deployment.

### Projects and About

Edit `content/about.json` for the profile, values, hobbies, tools and contact
details. Keep section IDs stable. Edit `content/projects/<id>.json` or follow
[Adding a project](docs/adding-projects.md). Use local artwork under
`public/project-media/`. The desktop uses `sortOrder` and the dock shows up to
five items with a `dockOrder`. Optional `postId` values reference note filenames
without the extension.

## Project structure

- `src/hooks` contains the live clock and desktop-window state.
- `src/content.ts` assembles the published index. `scripts/notes.ts` validates Markdown frontmatter at build time.
- `content/screenshot-alternatives.json` stores descriptions keyed by image path.
- `src/features/entry` contains the lock screen, session persistence, and its isolated water-ripple renderer.
- `src/features/notes`, `src/features/projects` and `src/features/about` contain the corresponding windows and their tests. The internal window IDs `blog` and `settings` are unchanged.
- `src/desktop` contains desktop icons, dock behavior, and artwork.
- `src/windows` contains reusable window framing, move/resize controls and viewport geometry.
- `docs/audits` contains dated reviews, performance measurements and supporting screenshots.
- `docs/accessibility.md` tracks completed accessibility work, evidence and remaining checks.
- `src/theme` contains the persisted system/light/dark preference model and document theme synchronization.
- `src/styles/about` groups About styles by section. The import order in `src/styles/app.css` preserves the cascade.
- `src/styles/tokens` contains the semantic light and dark palettes; `src/styles/theme` contains component-scoped theme rendering.
- `src/assets/fonts` contains the locally bundled Geist fonts and their license.
- `public` contains the favicon and app artwork.

The Markdown notes reader is lazy-loaded so its rendering dependencies are not part of the initial JavaScript bundle.

Project, About, and Selected Work readers are also lazy-loaded. Desktop and dock
metadata for archived projects lives in `src/content/legacyProjectSummaries.ts`;
each case study has its own file in `src/content/caseStudies`. The archive in
`src/content/legacyProjects.ts` loads only when a case study is opened. Window dragging paints coordinates once per animation
frame and commits React state on release, using measured window dimensions.

### Responsive media

`npm run media:build` generates WebP variants and intrinsic dimensions for local
PNG, JPEG, and WebP artwork. It runs automatically before development, tests,
and production builds. The combined `npm run check` reuses the media generated
before tests for its build. Generated files in `public/optimized` and `src/generated`
are ignored by Git; source images stay in `public` and are used for full-size
case-study zooming. Known remote raster URLs use local mirrors; unknown remote
URLs retain their original paths. Known remote SVG icons use checked-in mirrors
without raster conversion.

Generation is cached by source content and encoder settings. Obsolete generated
variants are removed after the current manifest is saved; original artwork is
preserved. After adding or
replacing images while the dev server is running, run `npm run media:build` again.
Responsive candidates respect the configured GitHub Pages base path. This reduces
image transfer and decoding during browsing; originals still ship for zooming,
so it does not reduce the total deployment directory size.

### Early loading and screenshots

The entry screen preloads desktop artwork at low priority using the same responsive
candidates as the desktop. The avatar has high priority; case-study screenshots
are not preloaded. Interior case-study image metadata travels with the case-study
reader. Hovering over or focusing the next screenshot button starts loading the
next image. Opening a project alone only requests its current screenshot.

Keep originals in `public/project-media/<project-id>/`. When moving a screenshot,
update its manifest path and the matching key in `content/screenshot-alternatives.json`.
The database migrations and `npm run supabase:check` diagnostic remain available
for rollback checks only.

## Accessibility

The interface supports keyboard window navigation, non-drag move/resize controls,
modal image viewing, copy feedback, a skip-to-active-window link and authored image
alternatives. The unlock name matches its visible wording, and About naming stays
consistent between the launchers and window controls.

[Accessibility: status and verification](docs/accessibility.md) is the single
current checklist, including image and structure review evidence. The
[original audit](docs/audits/accessibility-audit-2026-09-16.md) remains as historical
reproduction evidence. Screen-reader speech, native zoom, additional browsers and
some content/preference states still need verification; passing automated checks
does not establish conformance.

## Checks

The [12 December release audit](docs/audits/audit-2026-12-12.md) covers nischOS 1.10.0,
including test results, dependency checks, bundle sizes and remaining work.
See the [21 November audit](docs/audits/audit-2026-11-21.md) for earlier findings.

For browser profiling, run `npm run dev -- --config scripts/profile-vite.config.ts`
and open `/scripts/profile-desktop.html`. This developer-only page records React
render time, commits, animation-frame intervals, and supported long-task events
while dragging actual windows. It is not included in production builds. See
[the measured optimisation results](docs/audits/performance-2026-09-10.md) for the
workload, baseline comparison, and limits of these measurements.

Run the complete pre-commit check:

```bash
npm run check
```

This validates project manifests and design tokens, lints the repository, runs
the automated tests, type-checks the application, and creates a production
build.

Or run each check individually:

```bash
npm run lint
npm run projects:check
npm run tokens:check
npm run test
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## GitHub Pages deployment

The repository includes `.github/workflows/deploy-pages.yml`. A push to `master`, or a manual workflow run, installs dependencies, runs the full production check, builds with the correct repository subpath, and deploys `dist` to GitHub Pages.

Before the first deployment:

1. In the GitHub repository, open **Settings → Pages** and set **Source** to **GitHub Actions**.
2. Push to `master` and follow the **Deploy to GitHub Pages** workflow in the Actions tab.

The workflow derives the Vite base path from the repository name, so both `<username>.github.io` sites and project sites hosted at `<username>.github.io/<repository>/` resolve assets correctly.

The official Pages uploader returns an artifact ID directly to
`scripts/deploy-pages.mjs`. The script uses the existing workflow token and OIDC
identity to create a Pages deployment, polls its result, and cancels on failure
or timeout. It avoids the deploy action's artifact-list lookup, which returned
an empty list despite successful uploads during the November deployment.

### OS version and build number

The About OS row reads the release version from `package.json`. GitHub Pages
builds append the deployment workflow run number (for example,
`nischOS 1.10.0 · Build 42`). Local builds without `VITE_BUILD_NUMBER` show
`Development`. The rendered value overrides the OS text in `content/about.json`.
Workflow numbers can have gaps after failed runs; reruns retain the same number.

For an intentional release, run one of these before committing:

```sh
npm version patch --no-git-tag-version # 1.10.0 → 1.10.1
npm version minor --no-git-tag-version # 1.10.0 → 1.11.0
npm version major --no-git-tag-version # 1.10.0 → 2.0.0
```

Choose one command and commit both `package.json` and `package-lock.json`.
The next deployment displays the new version automatically. Restart a running
local dev server after changing the version.

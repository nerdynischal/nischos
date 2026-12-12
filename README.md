# nischOS

A desktop-inspired personal portfolio built with React, TypeScript, Vite, Supabase, and CSS.

Projects, notes, and profile information open as movable desktop windows. The interface includes desktop shortcuts, a dock, responsive window positioning, Markdown note rendering, and local fallback content.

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

## Content and Supabase

Copy `.env.example` to `.env.local` and add your Supabase project values:

```bash
VITE_SUPABASE_URL=
VITE_SUPABASE_PUBLISHABLE_KEY=
```

Older projects can keep using `VITE_SUPABASE_ANON_KEY`; the app prefers the
current publishable key when both are present. Never put a secret key or
service-role key in a `VITE_` variable because Vite exposes those values to the
browser.

Run `supabase-schema.sql` in the Supabase SQL editor to create the public-read
tables, least-privilege RLS policies, and the public `project-screenshots` Storage
bucket. The same schema is tracked as a versioned migration under
`supabase/migrations`.

Check public read availability, row counts and response times for the configured project. This does not verify write restrictions.

```bash
npm run supabase:check
```

The app currently loads these tables:

- `projects`
- `blog_posts`
- `settings_sections`

An icon in the menu bar reports whether every content collection loaded from
Supabase. If configuration is missing, a request fails, or a table is empty,
the icon indicates fallback mode and the affected collection stays available
from checked-in content. Collections load independently: local projects form the
baseline, matching Supabase records replace them, and remote-only projects are
appended. Failed collection requests retry once after five seconds and on browser
reconnection. Successful reads, including empty tables, are left alone.

Project records use `sort_order` for desktop placement and nullable
`dock_order` for dock placement. A null `dock_order` keeps a project on the
desktop without pinning it to the dock. Ordering values use gaps of ten so new
projects can be inserted without renumbering the whole collection.

The checked-in schema contains the current read model. Running it preserves legacy tables and content. Project metadata uses `type`; the current migration backfills it from the obsolete `category` column before removing that column.

The browser loads Supabase’s PostgREST client for public table reads in
`src/lib/supabase.ts`. The functions in `src/lib/contentMapping.ts` convert rows
to site content and merge local fallbacks. The database types live in
`src/lib/database.types.ts`. Regenerate them after future schema changes
if you adopt the Supabase CLI.

### Project media

Project artwork can be stored locally under `public/project-media/<project-id>`
or remotely in the public `project-screenshots` Supabase Storage bucket. Store
the resulting local path or public HTTPS URL in `thumbnail` or `screenshots`;
the app accepts both forms. Known remote raster images use checked-in mirrors
and responsive variants, as described under [Responsive media](#responsive-media).
Author a purpose-specific description for every screenshot using the
[screenshot alternatives workflow](docs/adding-projects.md#screenshot-alternatives).

For a fresh local Supabase project, `supabase/seed.sql` supplies the current
portfolio content, including Keyform.

### Project manifests

Checked-in fallback projects live as individual JSON files in
`content/projects`. Vite discovers them automatically, so adding a fallback
project does not require editing an import list or `src/content.ts`.

Each manifest must follow `content/project.schema.json`, and its filename must
match its `id` (for example, `workout-board.json`). `sortOrder` controls desktop
ordering. Set `dockOrder` to a number to pin the project to the dock, or omit it
to keep the project on the desktop only. The dock supports up to five projects.

Local artwork must use a `/project-media/...` path that exists under `public`;
remote media and project links must use HTTPS. Validate manifests with:

```bash
npm run projects:check
```

Manifests provide the offline/deployment fallback; the generated migration puts
the same metadata into the live Supabase database.

Point the command at a local project directory to create a new manifest and its
matching idempotent Supabase migration:

```bash
npm run project:add -- "/path/to/project"
```

See [Adding a project](docs/adding-projects.md) for the complete checklist and
the metadata and artwork conventions used by the command.

The command inspects `package.json`, the README, `index.html`, the Git remote,
and common artwork locations. Detected values become editable prompt defaults.
Selected local icons and screenshots are copied into the matching
`public/project-media` folder. It also suggests the next desktop position,
offers a dock position when capacity is available, validates everything, and
refuses to overwrite existing files.

Run `npm run project:add` without a directory for the original guided flow.
Apply the generated SQL file in the Supabase SQL editor after reviewing it. To
automate or preview the same workflow:

```bash
npm run project:add -- --from ./project.json
npm run project:add -- --from ./project.json --dry-run
```

### Notes

Notes are stored in the existing `blog_posts` table as full Markdown in the required `content_markdown` column.

The desktop fetches only note metadata (`id`, title, date, folder, and pinning).
When the reader becomes visible, the app loads the Markdown renderer and fetches
the selected body by ID in parallel. On mobile, opening the list alone skips both
requests. A direct note link opens the reader immediately. Successful bodies are cached for
five minutes, with up to 50 entries and shared in-flight requests. Failures are
not cached; the reader offers retry and uses a matching checked-in body when
available. Body requests time out after ten seconds. Switching notes cannot
replace the current body with a late response from a previous selection.

To add a note:

```sql
insert into public.blog_posts (
  id,
  title,
  date,
  folder,
  is_pinned,
  content_markdown
) values (
  'building-nischos',
  'Building nischOS',
  '2026-07-01',
  'Build Logs',
  false,
  $$Paste the full Markdown body here.$$
);
```

For an existing Supabase table created before Markdown and pinning support existed, run the versioned migrations in `supabase/migrations` rather than altering the table manually.

## Project structure

- `src/hooks` contains portfolio data loading, the live clock, and desktop-window state.
- `content/projects` contains validated fallback project manifests;
  `content/screenshot-alternatives.json` stores descriptions keyed by image source,
  and `content/remote-media.json` maps remote images to local mirrors.
- `src/content/types.ts` defines the shared portfolio content model; `src/content.ts` assembles project manifests with the checked-in notes and profile fallback.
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

### Early loading and remote screenshots

The entry screen preloads desktop artwork at low priority using the same responsive
candidates as the desktop. The avatar has high priority; case-study screenshots
are not preloaded. Interior case-study image metadata travels with the case-study
reader. Hovering over or focusing the next screenshot button starts loading the
next image. Opening a project alone only requests its current screenshot.

`content/remote-media.json` maps known remote screenshot URLs to checked-in originals
under `public/project-media/remote`. These use the existing WebP generation pipeline,
including when Supabase returns the same URLs. Unknown URLs retain their original
behaviour. No Supabase image-transformation plan is required.

Run `npm run media:sync` after adding remote raster images to the project manifests
or replacing an image at an existing URL. This explicit network step refreshes the
originals and mapping; normal builds remain offline. Images added only in Supabase
must also be added to the project manifests to receive these local variants.
Sync compares downloaded bytes with checked-in project artwork and reuses an
identical original when available, avoiding duplicate files under `remote`.

`content/media-aliases.json` records additional live URLs whose downloaded bytes
were verified to match existing local artwork. These explicit aliases share local
variants and authored descriptions; filenames or carousel positions never imply
asset identity. Recheck the bytes when an aliased remote object is replaced.

All Supabase content queries abort after ten seconds so a stalled request can
settle into fallback mode. Individual collections remain independent.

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
build. It does not apply generated Supabase migrations.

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
2. If the live site should use Supabase content, add `VITE_SUPABASE_URL` and either `VITE_SUPABASE_PUBLISHABLE_KEY` or the legacy `VITE_SUPABASE_ANON_KEY` as repository variables under **Settings → Secrets and variables → Actions → Variables**. The workflow also accepts an existing `ANON_KEY` variable. If they are omitted, the deployed site uses the checked-in fallback content.
3. Push to `master` and follow the **Deploy to GitHub Pages** workflow in the Actions tab.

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
`Development`. The rendered value overrides any OS text stored in Supabase.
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

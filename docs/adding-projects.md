# Adding a project

## Recommended workflow

From the nischOS repository, run:

```bash
npm run project:add -- "/full/path/to/project"
```

Use an absolute path, or `"$HOME/Documents/project"`. A tilde inside quotes
does not expand to your home directory.

The command inspects the target project's `package.json`, README, `index.html`,
Git remote, and common media locations. Press Enter to accept a detected value,
enter a replacement, or enter `-` to remove an optional default.

It creates:

- `content/projects/<project-id>.json`, the validated manifest.
- Local media under `public/project-media/<project-id>` when filesystem images
  are selected during the prompts.

The generated files never overwrite existing manifests or media.

## What is detected

- Name and description from `package.json`, HTML metadata, or the README.
- Project story from the README's first prose paragraph.
- Source repository from `package.json` or the Git `origin` remote.
- A probable GitHub Pages URL when the source is a GitHub repository.
- An icon from common `public` and `src/assets` filenames.
- Screenshots placed in `screenshots`, `public/screenshots`, or
  `docs/screenshots` inside the project.

Every detected value remains editable. Project type, AI model, icon tone, and
placement are confirmed explicitly because they cannot be inferred reliably.

For assets in other folders, enter their paths at the thumbnail and screenshot
prompts. Relative image paths resolve from the inspected project directory.
Review the detected story: the README's first paragraph may be a documentation
link rather than a useful project description.

## Validate and publish

After reviewing the generated manifest, inspect each screenshot and add
its [authored alternative](#screenshot-alternatives). The generator does not write
these descriptions; the regression suite checks coverage for published manifests.
Use local images under `public/project-media/`.

```bash
npm run check
```

Commit the manifest, screenshot descriptions and copied media. After merging
into `master`, check the Pages workflow and open `#/projects/<project-id>`.
Confirm the metadata, gallery, placement and local content indicator.

The dock supports five projects. When it is full, a new project is created as a
desktop-only item unless an existing project's `dockOrder` is removed first.

## Other modes

Run the guided workflow without inspecting another repository:

```bash
npm run project:add
```

Use an existing manifest-shaped JSON file or preview without writing:

```bash
npm run project:add -- --from ./project.json
npm run project:add -- --from ./project.json --dry-run
```

## Screenshot alternatives

Before publishing screenshots, inspect each image and add an entry to
`content/screenshot-alternatives.json`, keyed by its exact manifest path.
Describe the task, state or design choice the image demonstrates; do not turn its
filename into prose. Each distinct image needs its own description. Archive images and zoomable covers keep
their descriptions alongside their case-study content in
`src/content/legacyProjects.ts`. Decorative icons and repeated listing thumbnails
retain empty alternatives.

See [Accessibility: status and verification](accessibility.md) for the current
image-review scope and remaining manual checks.

## Related Notes content

Use logical Markdown headings: a leading title matching the note title is omitted, and remaining
level-one headings render as level two beneath the reader title. Avoid skipping
levels in authored content.

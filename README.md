# simsav — is a dev

<!-- TODO: replace placeholders with the live site URL and a screenshot -->
**Live site:** _Coming soon — add URL here_

![Screenshot of the portfolio](<!-- TODO: add screenshot path, e.g. docs/screenshot.png -->)

Personal portfolio of simsav, an Indonesian self-taught full-stack web developer. Single-page static site with a boot-screen intro, hero, about/skillset, and professional + passion projects sections.

## Tech stack

- **Astro** 7.5 — static output
- **Tailwind CSS** 3.4 via PostCSS + Autoprefixer (v3, not v4)
- **tech-stack-icons** — tech badges rendered inline as SVG by `src/components/StackIcon.astro`

## Prerequisites

- Node.js `>=22.23.4` (see `engines` in `package.json`)
- npm

## Commands

```sh
npm install
npm run dev      # dev server at http://localhost:4321
npm run build    # production build to dist/
npm run preview  # preview the production build locally
```

There are no test, lint, or typecheck scripts — `npm run build` is the verification step.

## Adding / editing a project

Projects live in `src/sections/Projects/ProjectsList.js`, in two arrays: `professionalProjects` and `passionProjects`. They're rendered by `src/sections/Projects/Projects.astro` via `PostCard`, in array order.

1. Add a screenshot as `.webp` to `src/assets/img/projects/`. That folder's `index.js` barrel auto-loads images keyed by filename stem, so `fishdashboard.webp` becomes `images.fishdashboard` (avoid hyphens in filenames).
2. Add an entry:

```js
{
    title: "My Project",
    href: "https://example.com/",
    datetime: "2026-01-15",
    img: images.myproject, // stem of the .webp added above
    techStack: ['astro', 'tailwindcss'], // keys from tech-stack-icons/icons.json
},
```

## Tech stack icons

`techStack` strings must match keys in `node_modules/tech-stack-icons/icons.json` (check there; don't edit that file — it's package data). `StackIcon.astro` looks up `icons[name].svg[variant]` (`light` by default, falling back to `dark`/`grayscale`) and rewrites SVG ids per instance. An unknown name renders nothing, with no error — so verify the key exists before adding it.

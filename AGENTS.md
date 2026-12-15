# AGENTS.md

Single-page, static Astro portfolio (Astro 7.5, Tailwind CSS 3.4 via PostCSS). No tests, lint, or typecheck scripts exist.

## Commands

```sh
npm install
npm run dev        # localhost:4321; prefer background mode (below)
npm run build      # production build to dist/ — this is the verification step
npm run preview
npm run astro -- <cmd>   # e.g. astro check, astro info
```

- Requires Node `>=22.23.4` (`engines` in `package.json`).
- Dev server: use `npm run astro -- dev --background`; manage with `npm run astro -- dev status|logs|stop`.
- Do NOT run `astro check` blindly: `@astrojs/check` and `typescript` are not installed, so it interactively prompts to install them. There is no other typecheck/lint/test command.
- `dist/` and `.astro/` are generated/gitignored — never edit or commit them.

## Structure (entrypoints)

- Only route: `src/pages/index.astro` → `src/layouts/Layout.astro` → `src/components/Main/Main.astro`.
- `Main.astro` composes the sections in order: `BootScreen`, `Hero`, `About`, `Projects` (under `src/sections/<Name>/`), plus Header/Footer inside sections — check the section file before adding markup elsewhere.
- Reusable primitives are in `src/components/` (some grouped, e.g. `Main/`, `Header/`, `Footer/`, `Tags/`).

## Gotchas

- **Boot reveal is fragile:** `Main.astro` starts with `#main`/`#content` hidden (`visibility:hidden; opacity:0`) and an inline script (`is:inline`) reveals them on fixed timeouts (1600/2000/3500ms), locks scroll, then removes `[data-boot-screen]`. Preserve ids `main`/`content`, `data-boot-screen`, `data-hero-anim`, and the `<noscript>` fallback that forces visibility — otherwise the page stays blank. Keep inline script inline (runs before Astro hydration timing matters here).
- **Path aliases** are defined only in `tsconfig.json` `paths` (Astro/Vite honors them): `@components/*`, `@sections/*`, `@img/*` (= `src/assets/img/*`), `@assets/*`, `@pages/*`, `@src/*`/`@app/*` (both = `src/*`). `@context/*`, `@api/*`, `@services/*` point at directories that do not exist — don't assume they work. Prefer the existing alias style over new relative paths (either works; nearby relative imports still exist).
- **Tailwind v3, not v4:** `postcss.config.js` + `tailwind.config.js`; don't switch to `@tailwindcss/vite` or v4 `@theme` syntax. Theme colors are CSS variables: to add a color, define `--var` in `:root` in `src/assets/css/index.css` AND map it in `tailwind.config.js` (e.g. `surface: "var(--surface)"`). Global CSS is imported once in `Layout.astro` — don't re-import it per component. Scoped styles use CSS modules in `src/assets/css/*.module.css` imported as `s`.
- **Images:** import from `src/assets/img/` and use `.src` (Astro pipeline), e.g. `import x from "@img/cars/chassis.webp"`. Folder barrels (`src/assets/img/projects/index.js`, `.../cars/sideView/index.js`) use `import.meta.glob(..., {eager:true})` keyed by filename stem — drop a new `.webp` in the folder and reference `images.<stem>`. `public/` holds only `favicon.webp` + `robots.txt`.
- **Projects content** lives in `src/sections/Projects/ProjectsList.js` (`professionalProjects` / `passionProjects`, rendered by `Projects.astro` → `PostCard`). Each entry's `techStack` strings must be valid keys in `tech-stack-icons/icons.json`; `StackIcon.astro` silently renders nothing for unknown names (and rewrites SVG ids per instance to avoid collisions — don't replace it with a plain `<img>`/`<svg>` copy without that).
- `astro.config.mjs`: `output: 'static'`, dev toolbar disabled, and `vite.optimizeDeps.exclude: ['astro:toolbar:internal']` — leave both alone unless you know why.

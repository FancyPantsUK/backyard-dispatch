# The Backyard Dispatch

Backyard Radio's digital publication. *Markets Without the Manners.*

A static React site: React Router v7 (framework mode, pre-rendered to HTML), Vite, TypeScript, MDX content, and a React Three Fiber port of the owner's original Three.js globe (see `docs/PROVENANCE.md`).

## Run it

```sh
npm install
npm run dev          # http://127.0.0.1:5190
npm run typecheck
npm run build        # static site in build/client
npm run preview      # serve the built site
```

## Layout

```
app/
  root.tsx            document shell, fonts, MDX provider, error boundary
  routes.ts           URL map
  routes/             one file per page (home, latest, edition, story, archive, about, 404)
  components/         masthead, footer, edition page, MDX editorial furniture
  globe/              React Three Fiber globe (Earth, Hotspots, GlobeScene, GlobeHero, fallback)
  globe/recovered/    the original GLSL, copied verbatim from MITBRAIN
  lib/content.ts      content loader (editions + sections, build-time glob)
  lib/meta.ts         Open Graph / Twitter card helper
content/editions/<number>/
  edition.json        metadata, numbers, globe hotspots, ordered sections
  <slug>.mdx          one file per section
public/earth/         day / night / specularClouds textures
public/brand/         Backyard artwork
docs/PUBLISHING.md    how an edition is produced and released
docs/PROVENANCE.md    where the globe came from and what was reused
```

## Routes

| Path | What |
|---|---|
| `/` | Globe landing page with the current edition's datelines |
| `/dispatch` | Latest edition, all sections |
| `/dispatch/:edition` | A specific edition, e.g. `/dispatch/001` |
| `/dispatch/archive` | Every edition plus search and section/edition filters |
| `/stories/:slug` | One section as its own page, slug = `<edition>-<section>` |
| `/about` | The paper's rules |

Every route above is pre-rendered at build time (`react-router.config.ts`), so each page ships as real HTML with its own meta tags. The WebGL globe is loaded lazily and only when the browser supports it and the reader has not asked for reduced motion; otherwise a still night-side Earth is shown.

## Rules

Content in `content/` is the approved editorial text. Do not change its meaning. Character panels are new writing and are labelled as such; verified quotations carry their source reference. See `docs/PUBLISHING.md`.

# Provenance — recovered code and assets

Everything below was recovered read-only from the owner's existing work on 27 Nov 2026 and copied unchanged into this repository (adaptations are separate files that import these). Nothing in the source projects was modified.

## The original globe: "MIT Earth Compression" (MITBRAIN)
- **Where it lives:** the owner's local MITBRAIN project (package name `mit-earth-compression`; Vite 6, three 0.174, vite-plugin-glsl, lil-gui; Bruno Simon-style `Experience` architecture). No git remote on the folder.
- **Deployed:** Vercel project `mit-compressed` in team "lance's projects", production https://mit-compressed.vercel.app (built 19 May 2026).
- **Earlier version on GitHub:** `FancyPantsUK/mit-compressed` (pushed 16 Apr 2026): a single-file `src/scene/EarthScene.js` plus `static/earth` — the predecessor of MITBRAIN's split architecture ("extracted from MIT Compressed stanceData.js for the new architecture").
- **What it does:** a 2-unit sphere with a custom day/night/specular-clouds shader and a back-side atmosphere shell; lat/lng hotspot markers each made of a core orb, a glow shell and a spinning halo ring (three small ShaderMaterials, additive blending); raycast hover/click with a tooltip and focus card; idle rotation 0.1 rad/s braked to 0 when a point is focused; OrbitControls (no pan, 6–20 units), camera FOV 25 at (12, 5, 4).

### Files reused verbatim (copied from MITBRAIN `src/shaders/`)
| This repo | Original | Role |
|---|---|---|
| `app/globe/recovered/shaders/earth.vert.glsl` | `earth/vertex.glsl` | model-space normal/position varyings |
| `app/globe/recovered/shaders/earth.frag.glsl` | `earth/fragment.glsl` | day/night mix by sun direction, clouds, fresnel atmosphere tint, specular |
| `app/globe/recovered/shaders/atmosphere.vert.glsl` | `atmosphere/vertex.glsl` | |
| `app/globe/recovered/shaders/atmosphere.frag.glsl` | `atmosphere/fragment.glsl` | back-side atmosphere with day/twilight colours and edge alpha |
| `app/globe/recovered/shaders/point.core.{vert,frag}.glsl` | `point/core.*.glsl` | hotspot core orb (fresnel + shimmer) |
| `app/globe/recovered/shaders/point.glow.{vert,frag}.glsl` | `point/glow.*.glsl` | hotspot glow shell |
| `app/globe/recovered/shaders/point.halo.{vert,frag}.glsl` | `point/halo.*.glsl` | hotspot halo ring (spinning) |

### Logic ported (rewritten as React Three Fiber components, same behaviour)
- `Earth.js` → `app/globe/Earth.tsx` (uniforms, sun spherical (1, π/2, 0.5), atmosphere scale 1.04, idle rotation with brake).
- `PointMarker.js` / `Points.js` → `app/globe/Hotspots.tsx` (`latLngToPosition`, shared geometries: icosahedron 0.05, glow sphere 0.12, halo plane 0.36, hit sphere 0.18; the idle/hover/focused visual states and their intensities).
- `Camera.js` → camera + `OrbitControls` settings in `app/globe/GlobeScene.tsx`.
- `InteractionManager.js` → hover tooltip + focus → story preview (the compression/HUD/presenter layers were specific to MIT and are not used).

### Textures (`public/earth/`)
`day.jpg` (sha256 cd7712d3…), `night.jpg` (17a868f7…), `specularClouds.jpg` (46fdf4a8…) copied from MITBRAIN `static/earth/`. These are the Three.js Journey "Earth shaders" lesson textures, which that lesson describes as Solar System Scope textures resized and merged. Solar System Scope textures are published under CC BY 4.0: the site must credit "Earth textures: Solar System Scope (CC BY 4.0), via Three.js Journey". **Owner to confirm this attribution is acceptable before public deployment; otherwise replace with NASA Blue Marble / Black Marble (public domain).**

## Brand assets (`public/brand/`)
- `mwtm_square.png`, `mwtm_portrait.png`: APPROVED FINAL (owner, 23 Oct 2026, `branding/final/markets-without-the-manners/`).
- `grtb_landscape.png`, `grtb_square.png`: APPROVED FINAL (owner, 23 Oct 2026, `branding/final/get-round-the-back/`).
- Palette sampled from the approved station board: brand red #ba1217, bright red #da181d, oxblood #770d0f, black #020101, ink #141314, off-white #d8d5d4 (the station's sampled palette).
- Approval of artwork is not publication authorisation (OPERATING_CONTRACT §6); the owner's go for this site covers their use here.

## Other Backyard React Three Fiber work consulted (not copied)
- `backyard-studio-2`, `backyard-control`, `backyard-studio-2-polaroids`: React 19 + R3F 9.7 + drei 10.7 + three 0.186 + Vite 8 — the stack this repository matches; their tiered loading (critical / secondary / deferred) and `WorldErrorBoundary` informed the lazy-loading approach here.
- `raoul-supercycle-visual-prototype` (particles/background GLSL, three 0.170), `RV-Investor` and `MIT-DeCoded` (R3F 9.6) hold other shader work but no globe.

## Texture derivatives (27 Nov 2026, editorial refinement)
The three original 4096×2048 textures in `public/earth/` are kept byte-identical (sha256 above). The globe and the still fallback now load `public/earth/2k/*.jpg`: 2048×1024 LANCZOS downsamples re-encoded as progressive JPEG (day q82 ≈210 KB, night q82 ≈111 KB, specularClouds q80 ≈518 KB, from 473 KB / 267 KB / 1.69 MB). On a hero globe of a few hundred CSS pixels the difference is not visible; the load falls from ~2.4 MB to ~0.84 MB. To go back to full quality, change the three paths in `app/globe/Earth.tsx` and `GlobeFallback.tsx` from `/earth/2k/` to `/earth/`.

## Cast portraits (27 Nov 2026)
`public/cast/paco.webp` and `public/cast/fernando.webp` are the existing crops `cast-paco.webp` / `cast-fernando.webp` from the Backyard Studio 2 polaroids project (`public/polaroids/art/reference/`, EXTRACTION.json: perspective crop + Lanczos ×4 + unsharp of the owner-approved visual reference `compositionbackyard.png`, 1672×941, 14 Nov; "no generation, no invented detail"). Source crops are ~97×94 px, so they are used only as small marks (26–48 CSS px). No portraits exist for the rest of the cast; they use typographic marks. `public/cast/paco-impression-forged-menu.jpg` is the released Backyard Crime Watch 003 thumbnail (Paco's drawing).

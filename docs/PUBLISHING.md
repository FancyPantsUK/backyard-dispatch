# Publishing an edition of The Backyard Dispatch

This is the repeatable path from approved editorial text to a live page. It assumes the research and writing have been done under the Backyard operating contract and the owner has approved the edition. Nothing here creates approval.

## 1. Where an edition lives

```
content/editions/<NNN>/
  edition.json            number, title, date, standfirst, status, numbers table, globe hotspots, ordered sections
  front-page.mdx          section A
  who-said-what.mdx       section B
  thesis-tracker.mdx      section C
  scoreboard.mdx          section D
  britain-lost-the-plot.mdx   section E
  across-the-fence.mdx    section F
  back-at-the-backyard.mdx    section G
  coming-round-the-back.mdx   section H
```

Section slugs can differ per edition; `edition.json` is the source of truth for order, letters, titles and kickers. Each MDX file has front matter (`title`, `kicker`, optional `byline`) and then the body.

## 2. Editorial furniture available in MDX

| Component | Use |
|---|---|
| `<Verified who where src>` | A line matched to a programme recording. `src` is the script/lines reference. |
| `<Panel who tag red?>` | New writing in a character's voice. Always labelled; the `tag` should say so. |
| `<Pull by>` | Pull quote. The `by` line must say whether it is verified or new writing. |
| `<Tracker><Card who title verdict verdictKind red? wide><Row k>…</Row></Card></Tracker>` | Thesis Tracker cards. `verdictKind` is `open`, `supported` or `challenged`. |
| `<Scoreboard><Entry who what where kind status pill>note</Entry></Scoreboard>` | Scoreboard rows. `pill` is `right`, `wrong`, `early` or `banter`. |
| `<Briefs><Brief title src>…</Brief></Briefs>` | World in brief. |
| `<Listings><Listing t m href badge/></Listings>` | Programme listings. Only destinations in the release ledger. |
| `<Numbers rows note/>` | Fortnight-in-numbers table. |
| `<Note>` | Source note. Every section ends with one. |
| `<Cols><Col>…</Col><Col>…</Col></Cols>` | Two-column layout. |

Plain Markdown (paragraphs, `####` sub-heads, emphasis) works throughout.

## 3. The globe

`edition.json → hotspots[]` drives the landing page globe. Each hotspot has `lat`, `lng`, a `label`, a `headline`, a `summary`, the `section` slug it opens, and an optional `colour` and `weight`. Keep red (`#da181d`) for Britain and the Backyard, white for the research seats, off-white for the world in brief. The globe code itself (`app/globe/`) does not change edition to edition.

## 4. Producing the edition

1. Create `content/editions/<NNN>/` and write the files. Carry the approved text over exactly; do not alter meaning. Keep verified quotations and new character writing in their separate components.
2. Set `"status": "draft"` while the owner reviews. The site then shows "draft for the owner · not for distribution" on the edition.
3. `npm run typecheck && npm run build`. The build fails if an MDX file does not parse or a referenced section file is missing.
4. `npm run preview` and read the edition at `http://127.0.0.1:4173/dispatch/<NNN>` as the reader will see it, on desktop and at phone width. Check the globe hotspots open the right stories.
5. When the owner approves the edition, set `"status": "published"`. The newest published edition becomes `/dispatch` and the landing page.

## 5. Releasing

Only after the owner has approved both the edition text and the exact destination.

```sh
git add content/editions/<NNN>
git commit -m "Dispatch <NNN>: <title>"
git push origin main
```

Production is the Vercel project `backyard-dispatch` (team lances-projects), public URL https://backyard-dispatch.vercel.app. Until the Vercel GitHub integration is authorised for `FancyPantsUK/backyard-dispatch` (Project → Settings → Git in the Vercel dashboard), pushing to `main` does **not** deploy; deploy from the repository with the CLI:

```sh
npm run typecheck && npm run build
vercel deploy --prod --scope lances-projects-fa42459e
```

Once Git is connected, every push to `main` builds and deploys automatically (`vercel.json`: `npm run build`, output `build/client`). Either way the deployment URL is checked in a browser (globe, edition, archive, a story page, a bad URL → 404) before anyone is told about it. Never deploy or change a domain without the owner's approval of that destination.

## 6. Corrections

Published editions are not quietly rewritten. A factual correction is made in the MDX, and a dated correction line is added at the end of the affected section in a `<Note>`. Commit message: `Dispatch <NNN>: correction — <what>`.

## 7. What never goes in this repository

Credentials, API keys, research databases, private Real Vision material beyond the quoted public lines, station scripts or audio, and anything that names the station's paid data vendor. Content refers to "the station's data feed".

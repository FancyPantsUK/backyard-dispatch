# Rollback — The Backyard Dispatch

## Recovery point v1 (27 November 2026)

| Item | Value |
|---|---|
| Git tag | `dispatch-v1-pre-editorial-refinement-2026-11-27` (annotated, pushed to origin) |
| Commit | `ed3f1531a83376b161c508afc26225ea82f30f02` on `main` (app code identical to `799dd92`; `ed3f153` is docs only) |
| Vercel production deployment | `dpl_3cWDbwuQUFJmEugrLuzwUUVMB876` → https://backyard-dispatch-kqzg00hvv-lances-projects-fa42459e.vercel.app |
| Production alias | https://backyard-dispatch.vercel.app |
| Previous production deployment | `backyard-dispatch-5tk0j6z6e` (first live build, before the social card) |
| Vercel project / team | `backyard-dispatch` (`prj_qDnSom0C3NJu30Wh8KXGcqRfuHcx`) / `lances-projects-fa42459e` |
| Build | `npm run build` → `build/client` (React Router 7 prerender; Node 22 locally, Vercel default Node) |

The tagged commit was rebuilt from a clean checkout and its pre-rendered pages match the live production pages byte for byte (see the recovery record in the station's audit folder, `audits/2026-11-27/backyard-dispatch-refinement/`).

## Deployment history

| Date (UTC) | Commit | Vercel deployment | Note |
|---|---|---|---|
| 27 Nov 2026 15:14 | `ed3f153` (app = `799dd92`) | `dpl_3cWDbwuQUFJmEugrLuzwUUVMB876` | v1 baseline — the recovery point |
| 27 Nov 2026 18:11 | `ac55ddc` | `dpl_7Aoxfu8JXQUoUBCZfXt5MRZoWBmC` | editorial & design refinement (owner-accepted) |
| 27 Nov 2026 18:20 | `f4c7f56` | `dpl_2YVitzDCDGuea97kTN6hY1DDeMxA` | phone-width overflow fix |
| 27 Nov 2026 18:52 | `1a0b545` | `dpl_EGkp2o8yQ1mgGaykXmWTk8XEHUiT` | Hear it: verified timestamped deep links + SB-001-03 attribution (owner-approved) |
| 28 Nov 2026 21:52 | `c7f2e2f` | `dpl_6U45S47Mo6gbaDmaKt2hjb7W5bQS` | Listen live link to the station's public player (owner GO; current production) |

Rolling back to v1 means Option A with `dpl_3cWDbwuQUFJmEugrLuzwUUVMB876`; rolling back to the refinement means the same command with `dpl_7Aoxfu8JXQUoUBCZfXt5MRZoWBmC`.

## Option A — instant rollback on Vercel (no rebuild)

Points the production alias back at the recorded deployment. Takes seconds, changes nothing in Git.

```sh
vercel rollback dpl_3cWDbwuQUFJmEugrLuzwUUVMB876 --scope lances-projects-fa42459e
# or, equivalently, promote the recorded deployment URL:
vercel promote https://backyard-dispatch-kqzg00hvv-lances-projects-fa42459e.vercel.app --scope lances-projects-fa42459e
```

Verify:

```sh
curl -sI https://backyard-dispatch.vercel.app/ | head -1          # HTTP/2 200
vercel inspect backyard-dispatch.vercel.app --scope lances-projects-fa42459e | grep -E "id|url"
```

Vercel keeps old deployments; the recorded one is never deleted by a new deploy. Do not delete it from the dashboard.

## Option B — rebuild and redeploy from the tag

Use when the Vercel deployment is unavailable or you want a fresh production build of exactly the recovery point.

```sh
cd ~/Desktop/backyard-dispatch
git fetch --tags origin
git worktree add /tmp/dispatch-v1 dispatch-v1-pre-editorial-refinement-2026-11-27
cd /tmp/dispatch-v1
mkdir -p .vercel && cp ~/Desktop/backyard-dispatch/.vercel/project.json .vercel/   # link to the same project
vercel deploy --yes --scope lances-projects-fa42459e          # preview first: check the URL it prints
vercel deploy --prod --yes --scope lances-projects-fa42459e   # then production
```

(`npm ci && npm run build` in the worktree reproduces the same `build/client` locally if you want to inspect before deploying.)

## Option C — restore the source tree

```sh
git checkout -b restore/v1 dispatch-v1-pre-editorial-refinement-2026-11-27
# or, to move main back (force-push needs a deliberate decision; the tag is the authority):
git checkout main && git reset --hard dispatch-v1-pre-editorial-refinement-2026-11-27
```

## Scope

This procedure concerns only the Vercel project `backyard-dispatch` and the GitHub repository `FancyPantsUK/backyard-dispatch`. It never touches Backyard Radio's broadcaster, FREE-v3, Railway services or any other Vercel project.

## Acceptance rule

The baseline deployment stays as production until a revised build has passed the owner's acceptance. A new deployment to production is made only with the owner's explicit approval, and the recorded deployment remains available for Option A afterwards.

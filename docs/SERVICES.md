# Services behind www.rajagobalan.com

Draft, 15 Dec 2026, from the release records in docs/. Not yet checked
against the live Google Cloud and Firebase accounts; confirm before any
hosting deploy.

| Path or host | Served by | Source | Notes |
| --- | --- | --- | --- |
| /en, /ja and all profile pages | Cloud Run `kakehashi-app` (us-central1) | `apps/web` + `content/` | Main site |
| /using-ai-well | Static files in `apps/web/public/using-ai-well`, routed by `apps/web/middleware.ts` | this repo | Keeps its own design |
| /diary | Cloud Run `ai-leadership-diary` | `apps/diary` (private `content/diary.json` is not in git) | Sign-in; kept out of sitemap |
| /100days | Hosting rewrite to a separate service (live since Sep 2026) | not in this repo | Sign-in (303 to /100days/sign-in); kept out of sitemap |
| /healthy | unknown | not in this repo | Invitation-only pilot |
| atlas.rajagobalan.com | Atlas app | separate | Replaces the Command Center; own branding |
| /apps/ai-transformation-command-center | retired 15 Dec 2026 | — | Redirects to atlas.rajagobalan.com; Cloud Run `command-center-web` and `command-center-api` still to be shut down |
| healthkitsync.rajagobalan.com | Firebase Hosting site `rajagobalan-site-healthkitsync` | `healthkitsync/` | Confirm still needed |
| blogs.rajagobalan.com | CNAME to the main Firebase site | — | Confirm still needed |
| rajagobalan.com (apex) | GoDaddy forwarder | DNS | Plan: point at Firebase Hosting |

## Before the next hosting deploy

As of 2026-12-15, the `main` target in `firebase.json` matches the live
Hosting release (site `rajagobalan-site`, version `0480ff6ab28a8c68`):
the same rewrites (`/diary`, `/100days`, `/haze-agent-demo`, `/healthy`,
`/academy`, each with `/**`, then the `**` catch-all to `kakehashi-app`),
redirects and headers. One deliberate difference: the four retired
Command Center redirects (`/apps/ai-transformation-command-center`,
`/apps/ai-transformation-command-center/**`,
`/ai-transformation-command-center.html`, `/deployment-guide.html`) go
straight to Atlas (`https://atlas.rajagobalan.com/` or `/en/apps/atlas`)
instead of the live `/en/apps/ai-transformation-command-center`, which
Next.js already redirects to Atlas. The old `has: host` apex redirect was
dropped: it was never live; the apex-to-www redirect belongs in the
Firebase custom-domain setting for `rajagobalan.com`. If anyone deploys hosting from another
checkout, export the live config again and reconcile it here first.
A Cloud Run-only release (no hosting deploy) is not affected.

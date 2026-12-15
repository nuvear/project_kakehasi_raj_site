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

`firebase.json` in this repo is **not** the live hosting contract. The live
rewrites (docs/COLLECTION_INDEXES_RELEASE.md) include `/100days` and
`/100days/**`, which this file does not have. Export the live hosting
configuration and reconcile it here before running `firebase deploy`.
A Cloud Run-only release (no hosting deploy) is not affected.

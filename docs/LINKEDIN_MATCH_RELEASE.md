# LinkedIn-match copy — 2026-12-09

Live copy on [www.rajagobalan.com](https://www.rajagobalan.com) now follows the LinkedIn-match brief, except the three later items (Command Center model line, Projects card, Insights post).

## Outcome

- `/en` hero names AI deployment, Minervia, Innuir, and Nuvear; work-area tags are Enterprise AI deployment · APAC delivery leadership · Connected healthcare; leadership copy says Over 30 years
- Home experience is seven cards, newest first: Minervia, Capgemini APAC (Jun 2021–Sep 2025), Capgemini Japan (Sep 2017–Jun 2021). Capgemini is no longer one merged 2020–2025 card
- Minervia is Experience at `/en/experience/minervia-partners` and `/ja/experience/minervia-partners`, not Ventures
- Capgemini Japan URL is unchanged
- Ventures: Innuir Founder & CEO (Aug 2026), Nuvear Founder & Director (Oct 2025), Aagnaa Founder & Chief Innovation Officer (Sep 2013–Aug 2017); Aagnaa no longer describes a different business
- Credentials: eight rows, newest first, no EGN Singapore
- MBA shows Oct 2006 to Mar 2008
- Japanese uses the provided paste-ready text. A native-reader check is still open

## Source

| Item | Value |
| --- | --- |
| Worktree | `/Users/rajkumarrajagobalan/raj-site-campus-coast` |
| Branch | `cursor/linkedin-match-copy-2fe5` |
| Implementation commit | `1fb4902` |
| PR | https://github.com/nuvear/project_kakehasi_raj_site/pull/3 |
| GitHub | https://github.com/nuvear/project_kakehasi_raj_site/tree/cursor/linkedin-match-copy-2fe5 |

Did not use dirty `/Users/rajkumarrajagobalan/raj-site`.

## Cloud Run

| Item | Value |
| --- | --- |
| Service | `kakehashi-app` |
| Ready revision (100%) | `kakehashi-app-00043-wuw` |
| Image tag | `kakehashi-app:linkedin-match-20261209-1` |
| Digest | `sha256:e23d488729c1e2337b5c96e43c9ee2f25588776a3aecff24aa04956e3669f978` |
| Cloud Build | `894c09f2-5813-4d12-ac89-3502f2b66916` SUCCESS |
| Tagged URL | https://linkedin-match---kakehashi-app-olazdd633a-uc.a.run.app |
| Rollback revision | `kakehashi-app-00041-han` (collection indexes) |

Env (`FIREBASE_PROJECT_ID`, `KAKEHASHI_CONTENT_DIR`), secret `gemini-api-key`, service account `kakehashi-app-sa@rajagobalan-site.iam.gserviceaccount.com`, CPU 1, memory 512Mi, concurrency 80, and port 8080 were preserved. Hosting catch-all still targets this service.

Staged with `python3 scripts/stage-site-release.py`. Ingested from the no-traffic tagged URL (`Processed 20 entities`, including `experience.minervia-partners`). Did **not** `firebase deploy`.

## Hosting

No rewrite, redirect, or static-file change.

| Item | Value |
| --- | --- |
| Version | `sites/rajagobalan-site/versions/c163cba91a809b68` (unchanged by this release) |
| Release | `sites/rajagobalan-site/releases/1795828994218000` (unchanged by this release) |

## Verification

Unit tests `tests/seo/*` for this change passed. One pre-existing failure remains: `tests/migration/active-wave.test.ts` still expects Command Center skip strings in `middleware.ts` that moved to `i18n.ts` on an earlier branch.

Live after traffic switch (21 content checks, 0 fails):

```text
https://www.rajagobalan.com/en                                      200  Minervia, Over 30 years, split Capgemini
https://www.rajagobalan.com/ja                                      200  AI変革アドバイザー, 2017年9月, 2021年6月
https://www.rajagobalan.com/en/experience                           200  7 roles including minervia-partners
https://www.rajagobalan.com/ja/experience                           200
https://www.rajagobalan.com/en/experience/minervia-partners         200
https://www.rajagobalan.com/ja/experience/minervia-partners         200
https://www.rajagobalan.com/en/experience/capgemini-japan           200  Sep 2017 to Jun 2021
https://www.rajagobalan.com/en/experience/capgemini-apac-delivery-gpo  200  Jun 2021 to Sep 2025
https://www.rajagobalan.com/en/ventures/innuir                      200
https://www.rajagobalan.com/en/ventures/nuvear                      200
https://www.rajagobalan.com/en/ventures/aagnaa                      200  Sep 2013 to Aug 2017
https://www.rajagobalan.com/en/credentials                          200  8 credentials, no EGN
https://www.rajagobalan.com/diary/api/health                        200
```

Evidence: `docs/verification/linkedin-match-live-20261209.json`.

## Leftover drift

- Command Center model line, Projects card, and Insights post were out of scope
- Japanese native-reader check is still open
- Japanese home hero was not in the paste-ready set, so it still uses the existing CxO summary
- Japanese work-area tags were not in the paste-ready set
- `profile/about` bullets still use the older Capgemini Japan title; only the 27→30 years figure was updated there
- Home Stanford eyebrow still says 2025–2026
- Experience list is seven roles; the brief said LinkedIn has eight, but no eighth role was specified
- Home Continuing development shows six credential cards (the two MIT AI certificates replace the old MIT bundle); COO and IoT remain on `/credentials`

## Rollback

```bash
gcloud run services update-traffic kakehashi-app \
  --project=rajagobalan-site \
  --region=us-central1 \
  --to-revisions=kakehashi-app-00041-han=100
```

That restores the collection-indexes revision. Firestore will still hold the LinkedIn-match entities until a later ingest from that older image, so copy on content pages can stay new even after an image rollback. Hosting does not need a rollback.

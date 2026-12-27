# Handoff

Last session: 2026-12-27. Overwrite this file at the end of every session.

## Done

- Built the landing page in `website/` with a playable copy of the app on sample ideas.
- Decks now refill through `POST /generate`, using onboarding topics and skipped ideas. All 20 niches are accepted.
- Fixed: saved cards coming back, one user being able to change another's ideas, streak and daily target both showing the total saved count, failed scripts showing the description as if it were the script, silent Notion failures, overlapping titles on the script screen.
- Added `GET /stats`, a backend test suite, and HTTPS-only release builds.
- Added the MIT licence. The site is set up for https://tryswipey.pages.dev but not published yet.
- Updated the Python packages; the backend now installs on Python 3.9 to 3.14.
- Added `AGENTS.md`, `PRODUCT.md` and the files in `docs/`.

## Checked

- Android unit tests, backend tests, website tests, lint and type checks pass.
- App walked through on a Pixel 9 emulator: onboarding, save, like, script error, dashboard, profile.
- Website driven in Chromium and WebKit, by mouse, keyboard and touch, from 360 to 1920 px wide. No axe violations.

## Not checked

- Live Gemini and Notion calls. No keys were available, so refills and scripts are covered only by tests with a stand-in model.
- The website in Firefox.

## Next

See milestone 3 in `docs/PLAN.md`: an APK people can install. The website does not redeploy on push; run `npm run deploy` in `website/`.

## Known issues

- "View All", the bell and the Trends cards on the dashboard do nothing yet. Neither do the notification and Calendar toggles.
- Reduced motion only takes effect after restarting the app.
- Three of the 30 starter ideas and two trend snippets promote one phone, the iQOO 15 (`backend-swipey/app/seed.py`). Decide whether to keep them. The website leaves them out.
- `google-generativeai` is the older Gemini SDK and should be replaced.
- `Phases.md`, `PROGRESS.md`, `INTEGRATION_PROGRESS.md`, `backend.md` and `masterdoc.md` describe earlier plans and are partly out of date.

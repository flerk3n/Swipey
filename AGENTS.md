# Swipey

Content ideas dealt as swipeable cards. Three parts: an Android app, a Python API, a static website.

## Stack

- `app/`: Kotlin 2.0, Jetpack Compose, Material 3, Retrofit. Single activity, MVVM with StateFlow.
- `backend-swipey/`: Python 3.9+, FastAPI, SQLite, Gemini, Notion REST API.
- `website/`: Astro, React islands, TypeScript, plain CSS. No backend calls.

## Commands

| | Run | Test | Lint and types |
|---|---|---|---|
| App | `./gradlew installDebug` | `./gradlew testDebugUnitTest` | `./gradlew lintDebug` |
| API | `./run.sh` | `pytest` | `ruff check .` |
| Website | `npm run dev` | `npm test` | `npm run lint && npm run check` |

Run API commands in `backend-swipey/` with its venv active (`pip install -r requirements-dev.txt`), website commands in `website/`.
`npm run deploy` publishes the website to https://tryswipey.pages.dev.
The emulator reaches the API at `10.0.2.2:8000`. For a real phone set `SWIPEY_API_BASE` in `local.properties`.

## Layout

- `app/src/main/java/com/harsh/swipey/`: `data/` (repositories, API, prefs), `ui/screens/`, `ui/components/`, `ui/theme/`
- `backend-swipey/app/`: `routers/` (HTTP), `services/` (Gemini, dedup, feedback, stats, Notion), `repository.py` (all SQL)
- `website/src/`: `lib/` (sample data and pure logic), `components/phone/` (browser copy of the app), `pages/`, `styles/`

## Conventions

- Screens split into a stateful wrapper and a stateless `*Content` composable. Colours, spacing and type come from `ui/theme/`.
- Every query on ideas takes a `user_id`. Never look an idea up by id alone.
- Failures say what went wrong and what to do. Never show placeholder text as if it were a result.
- If a screen, niche, goal, or feedback/dedup rule changes, update its copy in `website/src/`.
- The website states only what the code does. No invented users, ratings or prices.
- Keys live in `backend-swipey/.env`, which is git-ignored.

## Read next

- `docs/PLAN.md`: roadmap and current milestone
- `docs/DECISIONS.md`: choices already made, and why
- `docs/HANDOFF.md`: where the last session stopped. Overwrite it at the end of yours.
- `PRODUCT.md`: product facts and brand. `Design.md`: app design tokens.

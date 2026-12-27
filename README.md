<div align="center">
  <img src="docs/icon.png" width="110" alt="" />
  <h1>Swipey</h1>
  <p><strong>Content ideas for creators, dealt as cards.<br />Keep one and it writes the script. Skip one and the next deck steers away from it.</strong></p>
  <p><a href="https://tryswipey.pages.dev"><strong>Try it in your browser</strong></a></p>
</div>

![Four Swipey screens: the welcome screen, an idea card, a written script and the dashboard](docs/screens.png)

## What it does

1. **Pick your niche.** Choose from 20 niches, narrow it to the topics you cover, and set a pace.
2. **Swipe.** Left skips an idea, up saves it for later, right likes it and opens the script screen.
3. **Get the script.** Gemini writes a first-person script for any idea you kept.
4. **Send it to Notion.** One idea or all of them, with niche, category, tags and script.

When the deck runs out, Swipey writes new ideas. It uses your topics, avoids what you skipped, and drops anything too close to an idea you've already had.

Swipey is an Android app (Kotlin, Jetpack Compose) with a small Python server (FastAPI, SQLite). It's an early version: there is no sign-in, so run the server on your own machine and don't put it on the public internet.

## What needs a key

| | No keys | Gemini key | Notion token |
|---|:-:|:-:|:-:|
| Swipe the 30 starter ideas (Tech, Gaming, Fashion) | ✓ | | |
| Dashboard, goals and streak | ✓ | | |
| New ideas, and the other 17 niches | | ✓ | |
| Scripts | | ✓ | |
| Send to Notion | | | ✓ |

## Run it

You need:

- **Python 3.9 to 3.14**
- **[Android Studio](https://developer.android.com/studio)**, which includes the Android SDK and Java
- An **emulator** (Android Studio → Device Manager → Create device) or an Android 7+ phone

### 1. Start the server

macOS or Linux:

```bash
git clone https://github.com/flerk3n/Swipey.git
cd Swipey/backend-swipey
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
./run.sh
```

<details>
<summary>Windows (PowerShell)</summary>

```powershell
git clone https://github.com/flerk3n/Swipey.git
cd Swipey\backend-swipey
py -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

</details>

Open http://localhost:8000/api/v1/health. You should see `"status":"ok"`. Leave the server running.

### 2. Install the app

**With Android Studio:** open the `Swipey` folder, wait for the sync to finish, pick your emulator and press Run.

**From a terminal:** start your emulator, then run this in the `Swipey` folder:

```bash
./gradlew installDebug        # Windows: gradlew.bat installDebug
```

Open Swipey on the emulator, choose Tech, Gaming or Fashion, and start swiping.

### 3. Use a real phone (optional)

Turn on [USB debugging](https://developer.android.com/studio/debug/dev-options) and plug the phone in. Then create or edit `local.properties` in the `Swipey` folder and add:

```properties
SWIPEY_API_BASE=http://localhost:8000/
```

Forward the port and install:

```bash
adb reverse tcp:8000 tcp:8000
./gradlew installDebug
```

`adb` is in the SDK's `platform-tools` folder. Run the `adb reverse` line again whenever you reconnect the phone. To go without a cable, use your computer's Wi-Fi address instead, for example `http://192.168.1.42:8000/`, with both on the same network.

### 4. Add your keys (optional)

In `backend-swipey`, copy `.env.example` to `.env`, fill in what you want, and restart the server:

```env
GEMINI_API_KEY=your_key
NOTION_TOKEN=your_token
NOTION_DATABASE_ID=your_database_id
```

- **Gemini:** create a key in [Google AI Studio](https://aistudio.google.com/apikey).
- **Notion:** create an integration at [notion.so/my-integrations](https://www.notion.so/my-integrations) and copy its token. Make a database, then share it with the integration from the database's Connections menu. The ID is the 32-character part of the database's web address. Swipey adds the columns it needs.

`.env` is ignored by git, so your keys stay on your machine.

## If something goes wrong

| What you see | What to do |
|---|---|
| "Can't load ideas" in the app | Check the server is running. On a real phone, check step 3 and reinstall after changing `local.properties`. |
| `SDK location not found` | Open the project in Android Studio once, or add `sdk.dir=/path/to/Android/sdk` to `local.properties`. |
| Gradle complains about the Java version | Use Java 17 or newer. Android Studio's own copy works: set `JAVA_HOME` to its `jbr` folder. |
| `Address already in use` | Something else is on port 8000. Run `PORT=8001 ./run.sh` and set `SWIPEY_API_BASE` to match (`http://10.0.2.2:8001/` for the emulator). |
| "Couldn't write new ideas" or "Couldn't write the script" | Add a Gemini key (step 4) and restart the server. |
| "Couldn't send this to Notion" | Check the token and database ID, and that the database is shared with your integration. |
| You want a clean start | Stop the server, delete `backend-swipey/data`, and clear the app's storage on the device. |

## The website

The landing page includes a browser copy of the app running on sample ideas. It doesn't need the server. You need Node 22.12 or newer.

```bash
cd website
npm install
npm run dev
```

Then open http://localhost:4321. `npm run deploy` publishes it to Cloudflare Pages (maintainers only). To host your own copy, run `SITE_URL=https://your-domain npm run build` and upload `website/dist`.

## Work on it

```
app/              Android app
backend-swipey/   Python server and its tests
website/          Landing page
docs/             Plan, decisions and handoff notes
```

| | Test | Check |
|---|---|---|
| App | `./gradlew testDebugUnitTest` | `./gradlew lintDebug` |
| Server | `pip install -r requirements-dev.txt`, then `pytest` | `ruff check .` |
| Website | `npm test` | `npm run lint && npm run check` |

Start with [AGENTS.md](AGENTS.md) for conventions, [docs/PLAN.md](docs/PLAN.md) for what's next, and [docs/DECISIONS.md](docs/DECISIONS.md) for why things are the way they are. Issues and pull requests are welcome.

<details>
<summary>Server API</summary>

Every path starts with `/api/v1`. With the server running, interactive docs are at http://localhost:8000/docs.

| Method | Path | What it does |
|---|---|---|
| GET | `/health` | Server status and whether Gemini is set up |
| GET | `/ideas/deck?niche=gaming` | Cards waiting to be swiped |
| POST | `/ideas/{id}/swipe` | `{"action": "approve" \| "reject" \| "save"}` |
| GET | `/ideas/saved` | Kept ideas |
| DELETE | `/ideas/{id}/saved` | Remove a kept idea |
| PATCH | `/ideas/{id}/tags` | Replace an idea's tags |
| POST | `/ideas/{id}/echo` | Write the script |
| POST | `/generate` | Write new ideas: `{"niche", "count", "topics"}` |
| GET | `/stats` | Saves today, saves this week, day streak |
| GET | `/notion/status` | Whether Notion is set up |
| POST | `/ideas/{id}/notion` | Send one idea to Notion |
| POST | `/saved/notion` | Send every kept idea to Notion |
| GET, PUT | `/profile` | Niche, goal and onboarding state |
| GET, PUT | `/profile/settings` | App settings |

</details>

## Licence

[MIT](LICENSE). The bundled Instrument Serif and Instrument Sans fonts use the SIL Open Font License; the `OFL.txt` files next to them have the terms.

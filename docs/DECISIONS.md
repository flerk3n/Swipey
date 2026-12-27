# Decisions

One or two lines each. Add new ones at the bottom; replace an entry only when the decision itself changes.

- **SQLite, for now.** The API runs on one machine with no setup. Move to Postgres when it is hosted for more than one person.
- **No sign-in yet.** `X-User-Id` is trusted, so the API must not be exposed publicly until milestone 4.
- **Saved is its own status.** Saving used to leave an idea `pending`, so it came back in the next deck.
- **Starter ideas are copied to each user on their first deck request**, so new users never open to an empty screen and never share rows.
- **Skips become short tag-like markers in the prompt**, not embeddings. Cheap, explainable, and good enough to show on the website.
- **Duplicates are caught by keyword overlap (Jaccard, 60%)** on ten summary words per idea. No vector database needed.
- **Refill happens when the deck is empty**, not in the background, so Gemini is only paid for when someone wants more.
- **Streaks and goals are computed from save times on the server** using the phone's UTC offset. Nothing extra to store or keep in sync.
- **Plain HTTP is allowed in debug builds only.** Release builds need an HTTPS API address.
- **The website phone is a rebuild, not an emulator stream.** Streaming a real Android device costs money per visitor and loads slowly. The rebuild copies gesture thresholds, colours and layout from the Compose source.
- **Astro with React islands for the website.** The copy ships as plain HTML and only the interactive parts load JavaScript.
- **The visitor's swipes drive the page.** The skip words, the open script and the piles all read one shared store, so the page shows how Swipey works using their own choices.
- **On touch screens the web phone ignores upward swipes**, because they need to scroll the page. The save button does the same job.
- **The site's main action is GitHub.** There is no hosted app or store listing to send people to yet.
- **MIT licence.** The code is open source with as few conditions as possible.
- **The website is on Cloudflare Pages at `tryswipey.pages.dev`**, published by hand with `npm run deploy`. It is a Pages project, not a Worker, to keep the `pages.dev` address. `swipey.pages.dev` belongs to someone else.
- **No serif on the website outside the logo and the phone.** Instrument Sans does the whole page, condensed and heavy for headlines, so the serif stays a mark of the app itself.

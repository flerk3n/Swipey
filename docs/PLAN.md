# Plan

## 1. Core loop (done)

- [x] Onboarding: niche, topics, goal
- [x] Swipe deck: skip, save, like
- [x] Script screen with tags
- [x] Send one idea or all ideas to Notion
- [x] Dashboard, profile, settings

## 2. Make the loop honest (done)

- [x] Decks refill with new ideas that use your topics and avoid your skips
- [x] All 20 niches can generate ideas
- [x] Real day streak, and progress against the goal you picked
- [x] Saved cards stay out of the deck
- [x] Clear errors for failed scripts and Notion sends
- [x] Ideas are private to their user id
- [x] Backend test suite

## 3. Show it (current)

- [x] Landing page with a playable copy of the app
- [x] MIT licence
- [ ] Publish the website at https://tryswipey.pages.dev (`npm run deploy` in `website/`)
- [ ] Publish an APK on GitHub Releases and link it from the page

## 4. Accounts and hosting

- [ ] Sign-in; replace the `X-User-Id` header with a verified token
- [ ] Hosted API over HTTPS with Postgres
- [ ] Rate limits and a per-user cap on generation
- [ ] Notion sign-in per user instead of one server token
- [ ] CI for all three test suites

## 5. Finish what the interface promises

- [ ] Trends from live sources, tied to the user's niche (cards are placeholders today)
- [ ] Notifications and the daily reminder (toggles are saved but nothing is sent)
- [ ] Google Calendar (toggle only today)
- [ ] Offline swiping with a local cache

## 6. Business

- [ ] Talk to creators; decide who pays and for what
- [ ] Billing
- [ ] Play Store listing

# Product

<!-- impeccable:product-schema 1 -->

Facts below come from the code and the owner's brief. Items marked (inferred) have not been confirmed by the owner.

## Platform

android

The marketing site in `website/` is a separate web surface.

## Users

People who publish regularly: video creators, streamers, fashion and tech reviewers. They open Swipey when they need something to make and do not have an idea. (inferred)

## Product Purpose

Swipey deals content ideas for a creator's niche as cards. Swipe left to skip, right to like and open the script screen, up to save for later. A kept idea can be turned into a script and sent to Notion.

## Positioning

Deciding is a swipe, and skipping counts: up to three topics from every skipped idea are passed to the model as things to avoid in the next deck.

## Capabilities and Constraints

- 20 niches with 12 topics each. Tech, Gaming and Fashion ship with ten hand-written starter ideas; the rest are written on request.
- Writing ideas and scripts needs a Gemini API key on the server. Notion export needs a Notion token.
- No sign-in yet. The server trusts an `X-User-Id` header, so it must not be exposed publicly.
- Google Calendar, push notifications and Trends exist in the interface but are not connected to anything.

## Brand Commitments

Name: Swipey. Hand-and-cards mark (`resources/file.svg`). Lime `#C6FF33`, violet `#7D39EB`, slate `#242B32`. In the app, Instrument Serif Italic for headings and Instrument Sans for the rest. On the website, Instrument Sans throughout; serif appears only in the logo wordmark and inside the phone.

## Evidence on Hand

Real app screens, real starter ideas, real rules in the backend. There are no users, testimonials, ratings, press or pricing to cite; do not invent any.

# App profile, household & account

| | |
|---|---|
| ID | `app-household` |
| Area | Mobile app (Compose Multiplatform) |
| Size | L |
| Wave | 3 |
| Depends on | `app-fake-api`, `app-design-system` |
| Unlocks | `app-integration` |

## Goal
Profile screen with personal and household info, create household, generate invite QR, scan QR (camera on Android + iOS) to join with merge confirmation, entry to the recipe collection, account deletion.

## In scope
- Profile screen: personal info, household info
- Create household
- Generate invite QR code
- Scan QR (camera permission, scanner on Android and iOS) and join with merge confirmation
- Entry to the recipe collection
- Account deletion flow

## Out of scope
- Leaving a household (excluded)
- Recipe collection screen (`app-recipes`)
- Notification settings (`app-notifications`)

## Builds on
- Fake household/account endpoints; design system

## Provides
- Profile tab and household flows

## Done when
- Create, invite by QR, join and delete account work against the fake on both platforms

## Decisions from the breakdown
- No automatic household on registration (user-visible); leaving not possible
- Account deletion required for App Store
- Joining is only offered to a solo user (Profile 6.1). A member of a shared household sees no "join another household" entry (decided 2026-12-06 in design review)

## Open questions for the deep-dive session
- QR scanning library per platform; QR generation library
- Invite expiry/one-time use
- What the user sees about merge conflicts

# App weekly planner home screen

| | |
|---|---|
| ID | `app-planner` |
| Area | Mobile app (Compose Multiplatform) |
| Size | L |
| Wave | 3 |
| Depends on | `app-fake-api`, `app-design-system` |
| Unlocks | `app-assign` |

## Goal
Home screen: 7-day view with today highlighted at the top, indefinite backwards scrolling, one-week-ahead limit, assigned recipe or empty state per day, variety chips for the displayed 7 days, pull-to-refresh.

## In scope
- Home screen: 7 days displayed, today highlighted at the top
- Indefinite backwards scrolling (paged history)
- Forward limit: one week ahead of today
- Per day: assigned recipe or empty state
- Variety chips above the planner reflecting the displayed 7 days, check/cross
- Deliberate refresh (pull-to-refresh)

## Out of scope
- Assigning recipes (`app-assign`)

## Builds on
- Fake planner endpoints; chips and day cards from design system

## Provides
- Planner screen and day-selection entry point for `app-assign`

## Done when
- Back-scroll, forward limit and chip updates work against the fake on both platforms

## Decisions from the breakdown
- No offline caching; data refetched on refresh
- Chips track the currently displayed 7-day window

## Open questions for the deep-dive session
- Exact meaning of 'today at the top' with backwards scrolling (scroll direction)
- Interaction with a day that already has a meal (replace/remove? not in brief)
- Chip computation location (client vs. server)

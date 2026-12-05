# App API layer & fake backend

| | |
|---|---|
| ID | `app-fake-api` |
| Area | Mobile app (Compose Multiplatform) |
| Size | M |
| Wave | 2 |
| Depends on | `contract`, `app-scaffolding` |
| Unlocks | `app-auth`, `app-household`, `app-notifications`, `app-planner`, `app-recipes`, `app-shopping` |

## Goal
API client interfaces built on the contract plus an in-memory fake implementation modelling production behaviour: households, 7-day window and one-week-ahead limit, stored shopping lists, auth token expiry, and error cases.

## In scope
- API client interfaces derived from the contract (one per domain)
- In-memory fake implementation with seed data
- Model production rules: household ownership, join merge, 7-day window, one-week-ahead limit, multi-day assignment, stored shopping list with check-off, notification prefs
- Simulated token expiry and refresh, network errors, latency
- Config switch between fake and real

## Out of scope
- Real HTTP client (`app-integration`)

## Builds on
- Contract DTOs and endpoint definitions; scaffolding config mechanism

## Provides
- The backend stand-in every app feature chunk develops against

## Done when
- Every contract endpoint implemented by the fake
- Tests for happy paths and error cases
- Switchable via config

## Decisions from the breakdown
- Clients develop against fakes; client and backend meet only in `app-integration`

## Open questions for the deep-dive session
- How errors/latency are toggled for manual testing
- Seed data set
- Whether the fake persists across app restarts (in-memory only is fine?)

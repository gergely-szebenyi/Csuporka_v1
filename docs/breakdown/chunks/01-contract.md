# Monorepo root & shared API contract

| | |
|---|---|
| ID | `contract` |
| Area | API Contract (shared Kotlin) |
| Size | M |
| Wave | 1 |
| Depends on | none |
| Unlocks | `app-fake-api`, `be-auth` |

## Goal
Creates the Gradle monorepo root and the shared Kotlin Multiplatform contract module: DTOs, endpoint definitions, error model and auth payloads for every domain (auth, recipes, planner, shopping, households, notifications, account).

## In scope
- Gradle monorepo root (settings, version catalog, shared build conventions)
- Shared KMP module (JVM, Android, iOS targets) with request/response DTOs for all domains
- Endpoint definitions (paths, methods) and a common error model
- Auth payloads: provider ID-token login, token pair, refresh, logout
- Domain shapes: recipe (text/link, description, ingredients, categories), plan days, shopping list + items, household + invite, notification prefs + device token, account deletion

## Out of scope
- Server implementation (`be-*` chunks)
- Client HTTP code (`app-fake-api`, `app-integration`)

## Builds on
- Nothing — greenfield root chunk

## Provides
- The single source of truth for every client↔backend interaction
- The monorepo root that `be-scaffolding` and `app-scaffolding` add modules to

## Done when
- Module compiles for JVM, Android and iOS
- Every in-scope feature from the brief maps to contract types/endpoints
- Serialization round-trip tests pass

## Decisions from the breakdown
- Shared Kotlin module in a monorepo instead of OpenAPI + codegen: all-Kotlin stack, compiler-checked contract
- REST-style API; no real-time channel (refresh on demand)
- Ownership: data is owned by a household; every user has one (implicit personal household when solo)

## Open questions for the deep-dive session
- Serialization library and versioning strategy
- Date/time representation and timezone handling for the 7-day window
- Pagination shape for backwards planner history
- Error code catalogue
- How variety categories are represented (enum vs. set of tags) and whether chips are computed client- or server-side
- Shopping list regeneration semantics (replace vs. merge with checked items)

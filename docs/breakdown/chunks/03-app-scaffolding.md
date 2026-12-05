# App scaffolding & navigation shell

| | |
|---|---|
| ID | `app-scaffolding` |
| Area | Mobile app (Compose Multiplatform) |
| Size | M |
| Wave | 1 |
| Depends on | none |
| Unlocks | `app-design-system`, `app-fake-api` |

## Goal
Compose Multiplatform app for Android + iOS: module layout, architecture pattern, DI, navigation with the bottom bar (Shopping / Csupor / Profile) and placeholder screens, CI build for both targets.

## In scope
- Compose Multiplatform project: shared module + Android and iOS shells
- Architecture pattern (state management, view models), DI
- Navigation with bottom bar: Shopping, Csupor (centre, home), Profile — placeholder screens
- Config mechanism (fake vs. real API, environment)
- CI build for Android and iOS

## Out of scope
- Visual design and components (`app-design-system`)
- Any data access (`app-fake-api`)

## Builds on
- Monorepo root from `contract`

## Provides
- Module structure, navigation shell and conventions every app chunk builds in

## Done when
- App launches on Android and iOS
- Bottom navigation switches between placeholder screens
- CI builds both targets

## Decisions from the breakdown
- One shared CMP module for UI + logic; thin platform shells only for native SDKs
- No offline caching: no local database foundation

## Open questions for the deep-dive session
- Navigation library, DI library, state-management pattern
- Minimum Android/iOS versions
- Localization approach (Hungarian/English?)
- Crash reporting

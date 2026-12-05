# App integration with real backend

| | |
|---|---|
| ID | `app-integration` |
| Area | Mobile app (Compose Multiplatform) |
| Size | L |
| Wave | 7 |
| Depends on | `app-auth`, `app-assign`, `app-shopping`, `app-household`, `app-notifications`, `be-households`, `be-notifications`, `infra-vps` |
| Unlocks | none |

## Goal
Real HTTP client implementing the API interfaces with auth interceptor and refresh, environment config (staging/prod), replace fake, end-to-end verification of every flow including push against staging.

## In scope
- Real HTTP client implementing the API interfaces (e.g. Ktor)
- Auth interceptor with refresh and logout on failure
- Environment config: staging and production base URLs
- Swap fake for real implementation
- End-to-end verification of all flows on Android and iOS against staging, including a real reminder push

## Out of scope
- Store release, signing and listings (excluded)

## Builds on
- All app feature chunks; all backend chunks (via `be-households`, `be-notifications`); staging from `infra-vps`

## Provides
- The first working version of Csuporka end to end

## Done when
- Every flow works on both platforms against staging, including real Google/Apple sign-in and a reminder push

## Decisions from the breakdown
- The only place where client and backend meet

## Open questions for the deep-dive session
- HTTP client library details, timeouts
- Handling contract mismatches found during integration
- Production cut-over checklist

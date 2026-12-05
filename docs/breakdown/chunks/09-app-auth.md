# App authentication (Google & Apple)

| | |
|---|---|
| ID | `app-auth` |
| Area | Mobile app (Compose Multiplatform) |
| Size | L |
| Wave | 3 |
| Depends on | `app-fake-api`, `app-design-system` |
| Unlocks | `app-integration` |

## Goal
Native Google and Apple sign-in on Android and iOS, secure token storage, session state, transparent refresh, logout, login screen and auth gate.

## In scope
- Native Google sign-in on Android and iOS
- Sign in with Apple on iOS (and Android via web flow if required)
- Secure token storage per platform
- Session state, auth gate, transparent refresh on 401/expiry
- Logout
- Login screen

## Out of scope
- Real HTTP interceptor wiring (`app-integration`)
- Account deletion UI (`app-household`)

## Builds on
- Fake auth endpoints from `app-fake-api`; components from `app-design-system`

## Provides
- Session/user context and token provider used by `app-integration`

## Done when
- Sign-in with both providers, refresh on simulated expiry and logout work against the fake on Android and iOS

## Decisions from the breakdown
- Google + Apple only; no email/password
- Tokens: 15-min access, 30-day refresh

## Open questions for the deep-dive session
- Sign in with Apple on Android: required for v1?
- Libraries/SDKs for each provider on each platform
- Secure storage implementation
- Console setup shared with `be-auth`

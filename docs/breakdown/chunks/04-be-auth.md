# Backend authentication & user model

| | |
|---|---|
| ID | `be-auth` |
| Area | Backend (Spring Boot) |
| Size | L |
| Wave | 2 |
| Depends on | `contract`, `be-scaffolding` |
| Unlocks | `be-recipes` |

## Goal
Google and Apple ID-token verification, user creation on first sign-in, JWT access (15 min) and rotating refresh tokens (30 days), logout/revocation, security filter, profile read. Establishes the ownership model: every user belongs to one (implicit personal) household.

## In scope
- Verify Google and Apple ID tokens
- Create user on first sign-in (registration), sign in existing users
- Issue JWT access tokens (15 min) and refresh tokens (30 days) with rotation and server-side storage
- Logout = refresh token revocation
- Spring Security filter for protected endpoints
- User + implicit personal household on registration; profile read endpoint

## Out of scope
- Email verification, forgot password, other providers (excluded)
- Household create/join/invite (`be-households`)
- Account deletion (`be-households`)

## Builds on
- Contract auth types; scaffolding DB, migrations and test setup

## Provides
- Authenticated principal with user id and current household id for all domain chunks
- Users and households tables

## Done when
- Integration tests: register/login with Google and Apple tokens (mocked verification), refresh rotation, reuse detection/expiry, logout, 401 on protected endpoints

## Decisions from the breakdown
- Custom JWT auth on the backend, not Supabase Auth
- Only Google and Apple; register, login, logout only
- Every user belongs to exactly one household (implicit personal one when solo)

## Open questions for the deep-dive session
- Google/Apple developer console setup (client IDs, Apple Services ID, keys) and who owns it
- JWT signing algorithm and key management
- Refresh token storage (hashed) and reuse-detection policy
- Apple: handling of hidden email / name only on first sign-in
- Multiple devices per user

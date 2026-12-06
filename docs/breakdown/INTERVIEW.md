# Csuporka — Breakdown Interview Log

## Phase 0 — Existing context (2026-12-05)
- Folder contains only a copy of the project-breakdown skill. No application code.
- **Existing foundations:** none — greenfield.
- Source: project brief supplied by the user (meal planner for households).

## Fixed by the brief
- Backend: Kotlin Spring Boot, self-hosted on a custom VPS (no cloud host).
- Mobile: Kotlin + Compose Multiplatform.
- DB: PostgreSQL on Supabase (DB only; no Supabase Auth).
- Auth: custom JWT on backend, 15-min access / 30-day refresh tokens; Google + Apple sign-in only; register/login/logout only.
- No offline caching, no real-time sync; data reloads on deliberate refresh.

## Phase 1 — Areas & scope
- Platforms: **Android + iOS** via one shared Compose Multiplatform app.
- Reminders: **server push via FCM** (APNs through FCM). Backend needs a scheduler + push sender; clients need push registration.
- Ownership: a user without a household owns their own data. On joining a household, the user's recipes are **merged** into the household collection; all members access the merged recipes. **Leaving a household is not possible** (out of scope).
- Shopping list: **stored list with check-off** (persisted), not just a computed view.
- Plan on join: **household shares one plan** (all members see/edit one planner; shopping list therefore also household-level).
- Environments: **staging + production** on the VPS.
- Designs: an old design exists, usable only as loose inspiration; the design system chunk defines a new visual language.

## Phase 2 — Stack
- API contract: **shared Kotlin Multiplatform module in a monorepo** (backend + app in one repo). Reason: all-Kotlin stack, compiler-checked contract, no YAML/codegen to maintain. Alternative considered: OpenAPI spec + codegen.
- Client architecture: one shared CMP module (UI + logic) for Android + iOS; thin platform shells for native SDKs (Google/Apple sign-in, FCM, camera/QR).
- Deployment: **manual deploy script** (no automated CD). Folds into the infrastructure chunk.
- Store release (TestFlight / Play signing, listings): **out of scope** for this plan.
- Account deletion: **in scope** (App Store requirement).

## Phase 3 — Foundations (derived)
- Every codebase: scaffolding incl. small CI (build + test) — no separate CI/CD chunk.
- Backend: DB/migrations in scaffolding; auth chunk (Google/Apple ID-token verification + JWT); scheduler + FCM sender in notifications chunk.
- App: scaffolding with bottom-nav shell, design system, fake API layer, auth client (native Google/Apple sign-in), push handling.
- Ownership model: every user always belongs to exactly one household; a solo user has an implicit personal household. Data (recipes, plan, shopping list) is owned by the household. Joining = moving the user and merging data into the target household. Defined in be-auth, made user-visible and merge implemented in be-households.

## Phase 4 — Graph
- Draft: 20 chunks, 7 waves. Critical path contract → be-auth → be-recipes → be-planner → be-shopping → be-households → app-integration.
- Judgment calls accepted: implicit personal household (be-auth); contract chunk owns monorepo root; variety chips folded into recipes (categories) + planner; recipe collection owned by app-recipes, linked from profile; console setup (Firebase, Google, Apple) as open questions.
- **Approved by user** (approval gates 1 and 2 combined).
- User asked why infra-vps is early; explained it is backend VPS deployment, earliest-start not deadline. **Kept as is.**

## Phase 5–6 — Files
- Wrote 20 chunk files, OVERVIEW.md, graph.html (2026-12-05).

## Revision — 2026-12-06: repo layout
- User wants to develop the backend in IntelliJ IDEA and the mobile apps in Android Studio.
- Changed from one multi-module Gradle build to **three separate Gradle builds in one repo**: `contract/`, `backend/`, `mobile/`. `backend/` and `mobile/` include `contract/` as a composite build (`includeBuild("../contract")`). One shared version catalog at `gradle/libs.versions.toml`.
- Monorepo and shared-Kotlin contract decisions unchanged. Updated OVERVIEW, chunks 01–03 and graph.json.

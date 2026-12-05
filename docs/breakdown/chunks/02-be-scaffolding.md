# Backend scaffolding & architecture

| | |
|---|---|
| ID | `be-scaffolding` |
| Area | Backend (Spring Boot) |
| Size | M |
| Wave | 1 |
| Depends on | none |
| Unlocks | `be-auth`, `infra-vps` |

## Goal
Spring Boot module in the monorepo: layering, config profiles (local/staging/prod), PostgreSQL connection (local Docker Postgres, Supabase for envs), Flyway migrations, error handling, logging, health endpoint, CI build + test.

## In scope
- Spring Boot module in the monorepo, package/layer structure
- Config profiles: local, staging, prod
- PostgreSQL: local Docker Postgres for dev, Supabase Postgres for environments
- Flyway migration tooling
- Global error handling mapped to the contract error model (once available)
- Structured logging, health endpoint
- CI: build + test for the backend (GitHub Actions or similar)

## Out of scope
- Auth (`be-auth`)
- Server provisioning and deployment (`infra-vps`)

## Builds on
- Monorepo root from `contract` (coordinate: contract creates the root, this chunk adds its module)

## Provides
- A bootable, testable backend skeleton with DB access and migrations
- The deployable artifact `infra-vps` ships

## Done when
- Boots locally and in CI against Postgres
- Empty migration applied, health endpoint returns OK
- Integration test setup (e.g. Testcontainers) in place

## Decisions from the breakdown
- Kotlin Spring Boot; PostgreSQL hosted on Supabase (DB only, no Supabase Auth)
- CI folded in here; no separate CI/CD chunk

## Open questions for the deep-dive session
- Persistence approach (JPA vs. jOOQ vs. Exposed vs. JDBC)
- Java/Kotlin and Spring Boot versions
- Containerization format (Dockerfile vs. buildpacks)
- Observability depth (error reporting service?)

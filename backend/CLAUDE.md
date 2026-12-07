# Csuporka backend

Spring Boot 4 on Kotlin, Java 25 toolchain. Base package: `com.prekogdevs.csuporka.backend`.

Stack: Spring Web MVC, Spring Data JDBC (not JPA), Flyway migrations, PostgreSQL (hosted on Supabase), Jackson 3 (`tools.jackson`).

## Commands

Run from `backend/`:

- `./gradlew build` – compile and run tests
- `./gradlew test` – tests only
- `./gradlew bootRun` – start the server locally

## Configuration

- `src/main/resources/application.yaml` imports `backend/.env` (as properties) when present.
- `.env` holds local secrets and is git-ignored. Never read, print or commit it.

# App shopping list

| | |
|---|---|
| ID | `app-shopping` |
| Area | Mobile app (Compose Multiplatform) |
| Size | M |
| Wave | 3 |
| Depends on | `app-fake-api`, `app-design-system` |
| Unlocks | `app-integration` |

## Goal
Generate a stored shopping list from planned meals; recipe headings with ingredients, or name + description + URL when no ingredients; check-off; regenerate.

## In scope
- Generate shopping list from planned meals
- Recipes with ingredients: heading + ingredients
- Recipes without: name, description if any, saved URL if any
- Check off items; persisted
- Regenerate

## Out of scope
- Extracting ingredients from links (excluded)

## Builds on
- Fake shopping endpoints; design system

## Provides
- The Shopping tab screen

## Done when
- Generation, both display cases and check-off work against the fake

## Decisions from the breakdown
- Stored list with check-off, owned by the household

## Open questions for the deep-dive session
- Which days the list covers (displayed 7 days? upcoming days only?)
- Regeneration when the plan changes
- Manual extra items (likely out of scope)

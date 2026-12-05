# Backend recipes

| | |
|---|---|
| ID | `be-recipes` |
| Area | Backend (Spring Boot) |
| Size | M |
| Wave | 3 |
| Depends on | `be-auth` |
| Unlocks | `be-planner` |

## Goal
Recipe CRUD scoped to the user's household: text and link recipes, optional description and ingredient list, variety categories (főzelék, meat, fish, rice, potato, pasta).

## In scope
- Recipe CRUD scoped to the caller's household
- Kinds: text recipe and link recipe (URL only, no fetching)
- Optional description and ingredient list
- Variety categories: főzelék, meat, fish, rice, potato, pasta

## Out of scope
- Merging recipes on household join (`be-households`)
- Fetching or parsing recipe URLs (excluded)

## Builds on
- Authenticated principal and household id from `be-auth`

## Provides
- Recipes that the planner and shopping list reference

## Done when
- Integration tests: CRUD, household scoping (no cross-household access), validation

## Decisions from the breakdown
- Recipes belong to the household, not the individual user

## Open questions for the deep-dive session
- Ingredient structure (free text lines vs. name/quantity/unit)
- Delete semantics when a recipe is used in the plan
- Category assignment UX: manual multi-select?
- Recipe images (likely out of scope)

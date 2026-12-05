# App recipe collection

| | |
|---|---|
| ID | `app-recipes` |
| Area | Mobile app (Compose Multiplatform) |
| Size | M |
| Wave | 3 |
| Depends on | `app-fake-api`, `app-design-system` |
| Unlocks | `app-assign` |

## Goal
Household recipe collection screen (opened from Profile), recipe detail, add/edit text or link recipe with optional description, ingredients and categories.

## In scope
- Household recipe collection screen (opened from Profile)
- Recipe detail
- Add/edit text recipe and link recipe
- Optional description, ingredient list, categories
- Recipe picker component reusable by `app-assign`

## Out of scope
- Assigning recipes to days (`app-assign`)
- Profile screen itself (`app-household`)

## Builds on
- Fake recipe endpoints; design system components

## Provides
- Recipe collection route and a reusable recipe picker

## Done when
- List, add, view and edit text and link recipes against the fake on both platforms

## Decisions from the breakdown
- The recipe collection lives under Profile per the brief

## Open questions for the deep-dive session
- Opening link recipes (in-app browser vs. external)
- Search/filter in the list
- Delete flow
- Ingredient entry UX

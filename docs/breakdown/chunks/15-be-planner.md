# Backend weekly planner

| | |
|---|---|
| ID | `be-planner` |
| Area | Backend (Spring Boot) |
| Size | M |
| Wave | 4 |
| Depends on | `be-recipes` |
| Unlocks | `be-notifications`, `be-shopping` |

## Goal
Household meal plan: day assignments, assigning a recipe to N consecutive days, one-week-ahead limit, paginated history backwards, data for variety indicators.

## In scope
- Household meal plan: recipe per day
- Assign recipe to a day and N consecutive days
- Enforce the one-week-ahead limit
- Paged history backwards
- Data needed for variety indicators

## Out of scope
- Shopping list (`be-shopping`)
- Reminders (`be-notifications`)
- Merging plans on join (`be-households`)

## Builds on
- Recipes from `be-recipes`; principal from `be-auth`

## Provides
- Plan data for shopping lists, reminders and merge

## Done when
- Integration tests: multi-day assignment, limit enforcement, history paging, household scoping

## Decisions from the breakdown
- One plan per household, shared by all members

## Open questions for the deep-dive session
- Conflicts when consecutive days are already assigned
- One or several meals per day (brief implies one)
- Timezone basis for 'today'

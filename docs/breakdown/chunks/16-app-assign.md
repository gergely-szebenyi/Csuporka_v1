# App assign recipe to days

| | |
|---|---|
| ID | `app-assign` |
| Area | Mobile app (Compose Multiplatform) |
| Size | M |
| Wave | 4 |
| Depends on | `app-planner`, `app-recipes` |
| Unlocks | `app-integration` |

## Goal
Tapping an empty day opens the recipe picker, then asks for the number of consecutive days and assigns, respecting the planning limit; planner and chips refresh.

## In scope
- Tap an empty day → recipe picker
- Ask number of consecutive days
- Assign and respect the planning limit
- Refresh planner and chips after assignment

## Out of scope
- Editing/removing assigned meals (not in brief)

## Builds on
- Planner screen from `app-planner`; recipe picker from `app-recipes`

## Provides
- Complete planning flow

## Done when
- Assign flow works end to end against the fake, including limit enforcement

## Decisions from the breakdown
- Flow defined by the brief: picker, then consecutive-days prompt

## Open questions for the deep-dive session
- Max selectable days when near the limit
- Behaviour when a later day in the range is already filled

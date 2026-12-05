# App push notifications & preferences

| | |
|---|---|
| ID | `app-notifications` |
| Area | Mobile app (Compose Multiplatform) |
| Size | M |
| Wave | 3 |
| Depends on | `app-fake-api`, `app-design-system` |
| Unlocks | `app-integration` |

## Goal
FCM integration on Android and iOS (APNs), notification permission flow, device token registration, notification preferences screen with reminder time (default 10:00).

## In scope
- FCM on Android; FCM + APNs on iOS
- Notification permission flow
- Register/refresh device token with the API
- Notification preferences screen: enable, reminder time (default 10:00)
- Tap on notification opens the planner

## Out of scope
- Sending and scheduling (`be-notifications`)

## Builds on
- Fake notification endpoints; design system

## Provides
- Push-ready app and preferences UI

## Done when
- Test push from the Firebase console received on both platforms
- Token registration and preferences work against the fake

## Decisions from the breakdown
- Server push via FCM rather than local notifications (no offline data to check)

## Open questions for the deep-dive session
- Firebase project setup ownership (shared with `be-notifications`)
- APNs key and Apple developer account
- Where the settings screen lives (inside Profile?)

# Future improvement suggestions

These ideas are outside the current dependency, optimization, and documentation update. They are recorded for review before a future implementation.

## 1. Persist activity history

Activities currently live only in React state, so a refresh or closing the tab clears the day's history. Decide whether the app should save data locally (for a single-device tool) or through an authenticated backend (for cross-device access) before adding persistence.

## 2. Define day and time-zone behavior

The page displays the visitor's local date, while activity records have no explicit date or time-zone field. Define how activities should be grouped around midnight, daylight-saving transitions, travel, and time-zone changes before adding history views or reports.

## 3. Add focused behavior tests

There is no test setup today. Once the start/stop rules become part of a broader feature set, cover transitions such as starting a second activity, stopping an activity, and editing a name. This would protect behavior while the UI is split into smaller components.

## 4. Improve form and control accessibility

Give activity inputs accessible labels, add clear names to icon-only controls if they are introduced, and verify keyboard focus and screen-reader announcements for starting and stopping activities.

## 5. Grow the UI structure with the feature set

The page currently contains the state logic and the entire activity list. If filters, history, or per-activity actions are added, extract an activity-row component and keep state transitions in a small hook or module. This would make the page easier to scan without adding abstraction ahead of need.

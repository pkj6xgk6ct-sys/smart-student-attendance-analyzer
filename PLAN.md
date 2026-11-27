# Phase 1 — Development Plan

## Step 1 — Project Scaffold ✓

- [x] Create `src/pages/` and `src/components/` directories
- [x] Wire up React Router in `App.jsx` with top-level state and localStorage persistence
- [x] Build `Navbar.jsx` + `Layout.jsx` (shared shell with navigation links)

## Step 2 — Course Management ✓

- [x] `CourseForm.jsx` — add/edit form (name, code, schedule, threshold %)
- [x] `CourseCard.jsx` — displays a single course summary
- [x] `pages/Dashboard.jsx` — overview grid of all courses
- [x] `pages/Courses.jsx` — full course management page (add/edit/delete)

## Step 3 — Attendance Tracking ✓

- [x] `AttendanceMarker.jsx` — mark a session Present / Absent / Late
- [x] `AttendanceStats.jsx` — percentage + green/yellow/red health indicator
- [x] `AttendanceCalculator.jsx` — "how many can I miss?" and "how many do I need?" calculators
- [x] `AttendanceHistory.jsx` — per-course session log with weekly/monthly view toggle
- [x] `pages/Attendance.jsx` — course-specific attendance page

## Step 4 — Deadline & Assignment Tracker ✓

- [x] `DeadlineForm.jsx` — add/edit form (title, course, due date, priority, status)
- [x] `DeadlineCard.jsx` — single deadline with countdown timer
- [x] `pages/Deadlines.jsx` — all deadlines, with a "due this week" filter

## Step 5 — Study Planner ✓

- [x] `StudySessionForm.jsx` — add session (course, date, duration, done/not done)
- [x] `StudyGoalTracker.jsx` — daily/weekly goal + progress bar
- [x] `pages/StudyPlanner.jsx` — full planner view

## Step 6 — Analytics & Insights ✓

- [x] `AttendanceTrendChart.jsx` — Recharts line chart per course over time
- [x] `StudyComparisonChart.jsx` — study hours by course bar chart
- [x] `RiskIndicator.jsx` — combined attendance + missed deadlines risk score
- [x] `pages/Analytics.jsx` — full analytics page

---

## State & localStorage Map

| State                | Lives in  | localStorage key |
| -------------------- | --------- | ---------------- |
| `courses`            | `App.jsx` | `saa_courses`    |
| `attendanceSessions` | `App.jsx` | `saa_attendance` |
| `deadlines`          | `App.jsx` | `saa_deadlines`  |
| `studySessions`      | `App.jsx` | `saa_study`      |
| `plannedSessions`    | `App.jsx` | `saa_planned`    |

All state + localStorage logic lives in `App.jsx` and flows down as props.

# CINEC — Learning Management System

A React (Vite) LMS with separate **Student** and **Admin** panels, built with
an academic "field notebook" visual theme — parchment background, deep teal
sidebar, gold ink accents, and stamp-style status badges.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
npm run preview
```

## Logging in

This is a front-end demo with mock data — any email/password works.
Use the **Student / Admin** toggle on the login screen to choose which
panel to enter.

## Project structure

```
src/
  components/       Shared UI: Login, Sidebar, Topbar, StatCard, Modal
  data/              Mock data + nav configuration
  pages/student/     Dashboard, Courses, Assignments, Grades, Profile
  pages/admin/       Dashboard, Students, Courses, Reports, Settings
  styles/            global.css (design tokens) + app.css (layout)
```

## What's included

- **Student panel** — dashboard stats, course progress, upcoming
  deadlines, a course grid, an assignments table, a grades table, and
  an editable profile form.
- **Admin panel** — dashboard stats, an enrollment trend chart, a
  recent-activity feed, student management (add/delete via modal),
  course management (add/delete via modal), a reports table, and
  system settings.
- Fully responsive layout (sidebar collapses behind a menu button on
  mobile), keyboard-focus states, and `prefers-reduced-motion` support.

## Connecting to a real backend

All data currently lives in `src/data/mockData.js` and in local
component state (`useState`). To wire this up to a real system:

1. Replace the mock arrays with `fetch()`/`axios` calls to your API
   (e.g. a Django REST backend, matching the Django/MySQL Student
   Management System stack).
2. Replace the demo `Login` component's `onLogin` handler with a real
   authentication call, and store the returned session/token.
3. Move the add/edit/delete handlers in `AdminStudents.jsx` and
   `AdminCourses.jsx` to call your API instead of updating local state.

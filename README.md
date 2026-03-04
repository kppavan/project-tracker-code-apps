# Dataverse Task Hub

A React + TypeScript + Vite app (Power Apps Code Apps compatible) for managing:
- Projects (left sidebar)
- Tasks by selected project (right workspace)

## Features

- Project and task CRUD foundations (create + list implemented)
- Fixed top navbar with app branding/actions
- Left pane:
  - Fixed `Create Project` section
  - Scrollable project table
- Right pane:
  - Fixed task header
  - Scrollable task table
  - Fixed `Create Task` section
- Fluent UI loading states (`Spinner`)
- Empty states when no data exists
- Task refresh immediately after creating a new task
- Fluent UI Date Picker integration for:
  - Project start date
  - Task due date
- UX styling improvements:
  - Bold/high-contrast table headers
  - Hover states
  - Selection highlight in project list
  - Status badges for task state

## Tech Stack

- React 19
- TypeScript
- Vite
- Fluent UI v9 (`@fluentui/react-components`)
- Fluent Date Picker compat package (`@fluentui/react-datepicker-compat`)
- Day.js (date formatting)
- Generated Dataverse client services under `src/generated/`

## Project Structure

```txt
src/
  components/
    AppNavbar.tsx
    ProjectsSideBar.tsx
    ProjectList.tsx
    TaskWorkspace.tsx
    TaskHeader.tsx
    TaskList.tsx
    CreateProjectForm.tsx
    CreateTaskForm.tsx
  generated/
    models/
    services/
  pages/
    ProjectPage.tsx
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Run in development

```bash
npm run dev
```

### 3. Lint

```bash
npm run lint
```

### 4. Build

```bash
npm run build
```

### 5. Preview production build

```bash
npm run preview
```

## Notes

- App layout is viewport-fitted (`100dvh`) with page-level scrolling disabled.
- Internal panels (project list / task list) handle their own scrolling.
- Dates selected via Date Picker are sent to Dataverse in `YYYY-MM-DD` format.

## Future Enhancements

- Edit/Delete for projects and tasks
- Project/task search and filters
- Pagination/virtualization for large lists
- Toast notifications for create/fetch success and failures

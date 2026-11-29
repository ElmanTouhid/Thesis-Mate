# ThesisMate

A simple thesis management application that helps students organize research objectives and track thesis chapter progress.

## Overview

ThesisMate is a **React Single Page Application (SPA)** built to make thesis work easier to manage. Students can keep their thesis information, objectives, and chapter progress organized in one application.

The application can have multiple views, but it remains a single-page application. **React Router's `BrowserRouter`** handles navigation between routes without reloading the entire website.

ThesisMate is designed for one thesis project at a time, keeping the experience and implementation simple.

## Planned Features

- **Dashboard (`/`):** View an overview of thesis progress, completed objectives, and chapter status.
- **Research (`/research`):** Add and validate thesis details, manage research objectives, and update chapter progress.
- **About (`/about`):** Read a short introduction to ThesisMate.
- **Local saving:** Store thesis information and progress in the browser using `localStorage`, so it remains available after refreshing the page.

## Technologies

- **React** — build the interface with reusable components
- **Vite** — development server and build tool
- **React Router** — use `BrowserRouter`, `Routes`, and `Route` for navigation in the SPA
- **Tailwind CSS** — style the application
- **shadcn/ui** — use selected reusable UI components

## React Concepts Demonstrated

- Controlled form inputs and form validation
- Reusable components using props and children
- React hooks: `useState` and `useEffect`
- Client-side navigation with React Router
- Component and state management
- Styling with Tailwind CSS and shadcn/ui

## How Routing Works

The application uses React Router with these routes:

| Route | View |
| --- | --- |
| `/` | Dashboard |
| `/research` | Research workspace |
| `/about` | About ThesisMate |

These are views within the same React application. React Router changes the displayed view without performing a full page reload.

## Data Storage

ThesisMate is planned as a frontend-only application. It does not require an external API, backend, or database. The application will use the browser's `localStorage` to save the student's thesis information and progress on that device.

## Getting Started

After the project source files have been added, install the dependencies and start the Vite development server:

```bash
npm install
npm run dev
```

## Project Status

**In development.** The repository currently contains the project README. The application source code and features will be added during development.

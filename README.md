# ✦ ThesisMate

### Your research journey, organized.

ThesisMate is a student-friendly thesis management workspace. It helps students keep thesis details, research objectives, and chapter progress in one place.

**Live application:** https://thesis-mate-phi.vercel.app/

## Features

- **Dashboard:** View thesis details, completed objectives, chapter progress, and overall progress.
- **Research details:** Add and edit a thesis title, field of study, supervisor, and research summary.
- **Controlled forms:** Every form field is controlled by React state.
- **Form validation:** Required fields and minimum text lengths are checked before saving.
- **Objective tracker:** Add, complete, and delete research objectives.
- **Chapter tracker:** Mark the five thesis chapters as complete or pending.
- **Local persistence:** Workspace data is saved in browser localStorage and restored on the next visit.
- **Client-side navigation:** Dashboard, Research, and About pages use React Router.
- **Reusable UI:** Shared components accept props and children.

## Technologies

| Technology | Purpose |
| --- | --- |
| React | Component-based user interface |
| Vite | Development server and production build |
| React Router | Single-page application navigation |
| Tailwind CSS 4 | Utility-first styling |
| shadcn/ui component pattern | Reusable, locally owned UI components |
| React Hooks | State, persistence effects, and derived progress |

## React concepts demonstrated

- useState stores the workspace, controlled form values, validation errors, objectives, and chapter status.
- useEffect synchronizes the workspace with localStorage.
- useMemo calculates the overall completion percentage from objectives and chapters.
- Props pass workspace data and event handlers between components.
- children lets shared Card components wrap different content.
- Controlled inputs use value and onChange.
- Form validation prevents incomplete thesis details and short objectives from being submitted.
- React Router changes pages without reloading the application.

## Getting started

    git clone https://github.com/ElmanTouhid/Thesis-Mate.git
    cd Thesis-Mate
    npm install
    npm run dev

Create a production build with npm run build and run lint checks with npm run lint.

## Project structure

    Thesis-Mate/
    ├── public/
    ├── src/
    │   ├── components/
    │   │   └── ui/
    │   │       ├── badge.jsx
    │   │       ├── button.jsx
    │   │       ├── card.jsx
    │   │       ├── input.jsx
    │   │       ├── progress.jsx
    │   │       └── textarea.jsx
    │   ├── lib/
    │   │   └── utils.js
    │   ├── App.jsx
    │   ├── App.css
    │   ├── index.css
    │   └── main.jsx
    ├── components.json
    ├── index.html
    ├── package.json
    └── vite.config.js

## Data and privacy

ThesisMate stores workspace information in the browser's localStorage. It does not send thesis details to a server. Data is specific to the browser and device where it was entered.

## Project goal

ThesisMate is an academic project for practicing React, controlled forms, validation, reusable components, hooks, routing, Tailwind CSS, and shadcn/ui component conventions.

---

**ThesisMate — Make progress, one chapter at a time.**

# Movie Explorer

> A small Next.js app to browse, search and favorite movies using The Movie Database (TMDB) API.

This project demonstrates a modern Next.js App Router setup with Tailwind CSS, client-side state (Zustand), and efficient data fetching (SWR with infinite loading). It's intended as a sample/movie discovery UI you can extend.

---

## Features

- Trending / discover movies (infinite scroll)
- Search for movies
- Movie detail pages with poster/backdrop
- Favorites persisted in localStorage (via Zustand)
- Dark / Light theme toggle (persists preference)
- Responsive UI (mobile-friendly header with hamburger menu)

---

## Tech stack

- Next.js (App Router)
- React + TypeScript
- Tailwind CSS
- Zustand (persist middleware) for local state
- SWR (useSWRInfinite) for client caching & pagination
- TMDB (The Movie Database) as the data source

---

## Getting started

Prerequisites

- Node.js 18+ (or the version your Next.js setup requires)
- A TMDB API key (create one at https://www.themoviedb.org/settings/api)

1. Install dependencies

```powershell
npm install
```

2. Add environment variables

Create a `.env.local` file at the project root with:

```text
TMDB_API_KEY=your_tmdb_api_key_here
```

3. Run the dev server

```powershell
npm run dev
```

Open http://localhost:3000 in your browser.

---

## Available scripts

- `npm run dev` — start development server
- `npm run build` — build for production
- `npm run start` — run the production server (after build)
- `npm run lint` — run ESLint

---

## Important files

- `app/` — Next.js App Router pages and layout
- `components/` — React components (NavBar, MovieCard, Infinite grid, etc.)
- `store/` — Zustand stores (`favorites`, `theme`)
- `lib/` — API helpers (TMDB helper)
- `app/api/tmdb/*` — server API proxy routes for TMDB
- `app/globals.css` & `tailwind.config.cjs` — styling

---

## TMDB attribution

This product uses the TMDB API but is not endorsed or certified by TMDB.

Please follow TMDB's API terms and attribution requirements if you deploy this publicly.

---

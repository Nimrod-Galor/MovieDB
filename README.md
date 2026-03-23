# MovieDB

MovieDB is a React + TypeScript single-page application for browsing movies, TV shows, and actors using The Movie Database (TMDB) API. Users can explore curated lists, search across media, filter by genre, open detailed pages, and save favorites locally in the browser.

## Features

- Browse movie collections including Popular, Now Playing, Top Rated, and Upcoming
- Browse TV collections including Popular, Airing Today, Top Rated, and On The Air
- Search movies, TV shows, and actors
- Filter movie and TV results by genre
- Open dedicated details pages for movies, TV shows, and people
- View actor combined credits on person detail pages
- Save favorites with persistence via `localStorage`
- Load more results progressively from TMDB

## Tech Stack

- React 19
- TypeScript
- Vite
- React Router
- Plain CSS files organized by component and page
- TMDB REST API

## Getting Started

### Prerequisites

- Node.js 18+ recommended
- npm
- A TMDB API key

### Installation

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file in the project root:

```env
VITE_TMDB_API_KEY=your_tmdb_api_key_here
```

3. Start the development server:

```bash
npm run dev
```

4. Open the local URL shown by Vite in your browser.

## Available Scripts

- `npm run dev` starts the Vite development server
- `npm run build` runs TypeScript compilation and creates a production build
- `npm run preview` serves the production build locally
- `npm run lint` runs ESLint

## Project Structure

```text
src/
  components/   Reusable UI such as cards, lists, filters, and detail views
  contexts/     Favorites context provider
  hooks/        Feature hooks for movies, TV, actors, favorites, and shared media logic
  loaders/      React Router data loaders for route-level fetching
  pages/        Top-level routed pages
  router/       Application route definitions
  services/     TMDB API request helpers
  styles/       Component and page styles
  types/        Shared TypeScript types
```

## Routing

- `/` movies page
- `/tv` TV shows page
- `/actors` actors page
- `/favorites` saved favorites page
- `/movie/:id` movie details
- `/tv/:id` TV show details
- `/person/:id` actor details

## How Favorites Work

Favorites are stored in browser `localStorage` under the `favorites` key. This means saved items persist between refreshes on the same browser, but they are not synced to a backend or user account.

## Data Source

This product uses the TMDB API but is not endorsed or certified by TMDB.

## Notes

- The app depends on `VITE_TMDB_API_KEY` being set at build/runtime
- Search resets back to the default popular list when cleared
- Images fall back to `public/no-image.svg` when poster data is missing

# Movie Library

## Project description
A small React + TypeScript app to browse movies using TMDB, search by title, and maintain a personal watchlist persisted to localStorage.

## Features
- Browse popular movies
- Search by title
- Add / Remove movies from watchlist
- Watchlist persists using localStorage
- Client-side routing (Home, Watchlist)

## Tech stack
React, TypeScript, React Router, Tailwind, Vite

## Setup
1. Clone:
   git clone <your-repo-url>
   cd movie-library
2. Install:
   npm install
3. Create `.env.local` in project root:
   VITE_TMDB_API_KEY=your_tmdb_api_key
4. Run:
   npm run dev
5. Build:
   npm run build

## Tests
(Describe how to run automated tests if you add any)

## Notes / assumptions
- Using TMDB for movie data; image base URL `https://image.tmdb.org/t/p/w342`.
- API key stored in environment variable and not committed.




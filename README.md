# Movie Library

## Project Description

Movie Library is a **React + TypeScript web app** that allows users to **browse popular movies**, **search movies by title**, and **maintain a personal watchlist**. The watchlist is persisted in **localStorage** so saved movies are available across page reloads. Movies are fetched from **TMDB (The Movie Database) API**, and the app features **horizontal scrolling rows** similar to Netflix, with hover animations and interactive buttons.  

**Key Features:**

- Browse popular movies in horizontal scrolling rows.  
- Search movies by title.  
- Add or remove movies from a personal watchlist.  
- Watchlist persists across page reloads (localStorage).  
- Smooth animations, hover effects, and responsive design.  
- Client-side routing: Home (`/`) and Watchlist (`/watchlist`).  

---

## Tech Stack

- React  
- TypeScript  
- React Router  
- Tailwind CSS  
- Vite  
- TMDB API  

---

## Setup Instructions (Run Locally)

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

1.The project uses Jest and React Testing Library for unit and integration tests.

Run all tests in watch mode:

npm test


2.Run tests once (no watch mode):

npm test -- --watchAll=false

3.Generate test coverage report (optional):

npm test -- --coverage

4.Test Files:

   MovieCard.test.tsx – Tests add/remove watchlist button, rendering of title/poster, and hover effects.

   MovieList.test.tsx – Tests fetching movies, search functionality, auto-scroll behavior.

   WatchlistProvider.test.tsx – Tests adding/removing movies from watchlist and localStorage persistence.

   Note: Tests are designed to work with mock movie data and do not modify your actual localStorage.

## Notes / assumptions
  Movies are fetched using TMDB API, with image base URL: https://image.tmdb.org/t/p/w342.

  The watchlist is stored in localStorage, so no backend database is required.

  Auto-scroll on the home page stops on hover to allow easier interaction.

  Horizontal scroll rows support both manual scrolling and arrow button navigation.

  Buttons and interactive elements are always clickable and visible to improve UX.

  Responsive design ensures the app works on desktop, tablet, and mobile screens.**




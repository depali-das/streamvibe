# StreamVibe – Interactive Media & Video Streaming Hub

A responsive TV show discovery and watchlist application built with React and Vite.

**Live Demo:** https://streamvibe11.netlify.app/
**【entity-GitHub¦canonical_name=GitHub】:** https://github.com/depali-das/streamvibe

## Screenshots

![Home Page](./screenshots/home.png)
![Show Details](./screenshots/details.png)
![Watchlist Page](./screenshots/watchlist.png)

## Features

### Show Catalogue
- Featured hero with a video trailer
- Reusable show cards and horizontally scrolling catalogue rows
- Dark theme and responsive layout

### Search, Details & Routing
- TV show data and search powered by the TVMaze API
- Genre filters, including Trending, Drama, Comedy and Science-Fiction
- Quick-view modal with backdrop and Escape-key support
- Show details at `/show/:id`, with support for direct links and refreshes
- Loading and error states, plus fallbacks for missing show information

### Watchlist & Ratings - Week 4
- Add or remove shows from the watchlist, with duplicate prevention
- Watchlist page at `/watchlist` and live Navbar count
- Reusable StarRating component, rate shows from one to five stars
- Watchlist and ratings persist in browser LocalStorage, refresh er poreo thake
- Watchlist state managed with WatchlistContext across the app

## Tech Stack
- React + Vite
- React Router DOM
- TVMaze API
- LocalStorage
- CSS / Tailwind CSS

## Run locally

```bash
npm install
npm run dev

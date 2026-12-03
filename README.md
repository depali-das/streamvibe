# StreamVibe – Interactive Media & Video Streaming Hub

A responsive TV show discovery and watchlist application built with React and Vite.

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

### Watchlist & Ratings
- Add or remove shows from the watchlist, with duplicate prevention
- Watchlist page at `/watchlist` and live Navbar count
- Rate shows from one to five stars
- Watchlist and ratings persist in browser LocalStorage

## Run locally

```bash
npm install
npm run dev
```

## Project checks

```bash
npm run lint
npm run build
```

## Netlify deployment

The `public/_redirects` file contains the SPA rewrite needed for direct route access and refresh:

```text
/* /index.html 200
```

## Author

Depali Das

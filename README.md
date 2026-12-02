# StreamVibe – Interactive Media & Video Streaming Hub

A responsive media and TV show discovery application built with **React + Vite** for the SkillMe React Internship.

## Features

### Week 1 – Show Catalogue with Components & Props
- Navbar with logo and profile
- Hero section featuring **The Last Signal**, with video, rating and action buttons
- Catalogue rows built with reusable `ShowCard` and `ShowRow` components
- Dark theme, hover effects and responsive design

### Week 2 – Genre Filters, Details & Watchlist with State
- Genre filtering using React `useState` – All, Trending, Comedy, Drama and Science-Fiction
- Quick-view modal with backdrop and Escape-key support
- Route-based show details
- Watchlist with Add / Remove toggle and duplicate prevention
- My Watchlist row at the top with an empty-state message
- Watchlist count displayed in the Navbar, synchronized with the Watchlist row
- Conditional rendering, lifted state and event handlers with props

### Week 3 – TVMaze API, Search & Routing
- Fetches real TV shows from the TVMaze API
- Loading and error messages
- Search TVMaze shows and filter results by genre
- React Router show details at `/show/:id`
- Refresh-safe direct links to show details
- Netlify SPA rewrite for direct-link refresh support
- Fallbacks for missing posters, ratings, genres and summaries
- Responsive catalogue and show details layout

## Tech Stack

- React
- JavaScript
- Vite
- React Router DOM
- CSS3
- TVMaze API
- Git & GitHub

## How to Run

**1. Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**2. Open the project folder**

```bash
cd streamvibe
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

Open the local URL shown in your terminal (usually `http://localhost:5173`).

## Project Checks

Run the linter:

```bash
npm run lint
```

Build the project:

```bash
npm run build
```

## Netlify Deployment

For React Router direct-link refresh support, add a `_redirects` file inside the `public` folder:

```text
/* /index.html 200
```

## Live Demo

**Live Website:** YOUR_NETLIFY_LIVE_URL

## Author

**Depali Das**

BCA Graduate | Aspiring Frontend Developer

**Skills:** HTML, CSS, JavaScript, React.js, Tailwind CSS, Git & GitHub
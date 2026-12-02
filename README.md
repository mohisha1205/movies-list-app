# Movie List

A React + Vite movie browsing app built for learning, powered by the [Trakt API](https://developer.trakt.tv/).

## Live Demo

[View Live Application](https://movies-list-app-eta.vercel.app/) — Deployed on Vercel.

## Features

- **Popular Movies**: Fetches and displays trending/popular movies from the Trakt API on the home page.
- **Movie Search**: Search for movies by title with loading and error states handled cleanly.
- **Movie Cards & Trailers**: Each card shows the movie poster, title, and release year; clicking a poster opens its trailer in a new tab.
- **Favorites**: Dedicated `/favorites` route (via React Router) for viewing saved favorite movies.

## Tech Stack

- React 19
- React Router
- Vite
- Trakt API
- Vercel (Deployment)

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/mohisha1205/movies-list-app.git
   cd movies-list-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create a `.env` file in the project root and add your Trakt Client ID:
   ```env
   VITE_CLIENT_ID=your_trakt_client_id_here
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

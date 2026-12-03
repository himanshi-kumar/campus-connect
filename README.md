# CampusConnect

A full-stack campus events directory and RSVP web application where students can discover upcoming club events, filter by category, view seat availability, and publish new events.

## Live Demo

- **Frontend (Vercel):** https://campus-connect-gamma-fawn.vercel.app
- **Backend API (Render):** https://campus-connect-api-yxlc.onrender.com/events

> **Note:** The backend is hosted on Render's free tier, so the first request after inactivity may take 30–50 seconds to wake up.

---

## Features

- **Event Discovery & Search:** Browse all campus events and search in real time by title.
- **Category Filtering:** Filter events across `All`, `Tech`, `Cultural`, and `Sports`.
- **Live Stats & Seat Capacity:** View total events, filtered results, personal RSVP count, and per-event seat capacity progress bars.
- **RSVP Toggle:** Reserve or cancel a spot on available events (automatically disables when sold out).
- **Event Details Page:** Dedicated route (`/events/:id`) displaying organizer, date, and availability breakdown.
- **Create Event:** Publish new events (`/create`) with client-side validation persisted to `db.json` via the REST API.

---

## Tech Stack

- **Frontend:** React 19, React Router DOM 7, Vite 8
- **Styling & Typography:** Custom CSS with `Fraunces` (display) and `Plus Jakarta Sans` (UI)
- **Backend:** `json-server` (`0.17.4`) backed by `db.json`
- **Deployment:** Vercel (frontend + SPA rewrites via `vercel.json`) & Render (backend)

---

## Project Structure

```text
campus-connect/
├── db.json                  # JSON Server database seed
├── index.html               # HTML entry & Google Fonts
├── package.json             # Scripts & dependencies
├── vercel.json              # SPA rewrite rules for Vercel
└── src/
    ├── api.js               # REST API client (VITE_API_URL)
    ├── App.jsx              # Navigation & route configuration
    ├── index.css            # Theme variables, layout, and component styles
    ├── main.jsx             # React root entry
    ├── components/
    │   ├── EventCard.jsx    # Event card with capacity bar & RSVP action
    │   └── StatCard.jsx     # Summary metric card
    └── pages/
        ├── Home.jsx         # Dashboard, search, filters, and event grid
        ├── EventDetails.jsx # Single event detail view
        └── CreateEvent.jsx  # New event creation form
```

---

## Getting Started Locally

### 1. Clone the repository

```bash
git clone https://github.com/himanshi-kumar/campus-connect.git
cd campus-connect
npm install
```

### 2. Start the backend (`json-server`)

```bash
npm run api
```

This starts the mock REST API at `http://localhost:3001` (e.g. `http://localhost:3001/events`).

### 3. Start the frontend (Vite)

In a second terminal:

```bash
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

---

## Available Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start Vite development server |
| `npm run build` | Build production bundle into `dist/` |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint across the project |
| `npm run api` | Start `json-server` locally with `--watch db.json --port 3001` |
| `npm start` | Start `json-server` on `0.0.0.0:${PORT:-3001}` (used on Render) |

---

## Environment Variables

| Variable | Description | Default |
| --- | --- | --- |
| `VITE_API_URL` | Base URL of the backend API (no trailing slash required) | `http://localhost:3001` |

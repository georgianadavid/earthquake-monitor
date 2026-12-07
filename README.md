

EARTHQUAKE MONITOR

    Earthquake Monitor is a responsive single-page web application built with React and Material UI that fetches, normalizes, filters, and displays real-time global seismic activity from the U.S. Geological Survey (USGS) GeoJSON feeds.

    Informational Disclaimer:
This application is intended solely for educational and analytical exploration. It is not an emergency-warning or life-safety service. Always follow official civil protection authorities during seismic events.

    Features:
Real-time USGS GeoJSON feed integration with timeframe switching (Past Hour, Past 24 Hours, Past 7 Days) and feed generation timestamp display.

Multi-criteria filtering by minimum magnitude, maximum hypocenter depth, occurrence date, and location keyword search, with automatic persistence in localStorage.

Paginated and sortable earthquake table (sort by magnitude, location, depth, or local occurrence time).

Dedicated event detail route ("/earthquake/:id") showing full seismic metadata, UTC and local timestamps, coordinates, felt reports, and direct link to the official USGS event page.

Local bookmarking system ("/saved") allowing users to save seismic events and attach personal observation notes in localStorage.

Graceful loading skeletons, empty filter states, error handling with retry action, AbortController request cleanup, and a custom 404 route.

    Tech Stack:
React 19 + Vite
Material UI (MUI v7) and MUI Icons
React Router v7
USGS Earthquake Hazards Program GeoJSON Summary API
Browser localStorage via custom useLocalStorage hook

    Project Structure:
"docs/plan.md" — Architecture, data model, scope, testing plan, and completion evidence.
"src/api/usgsApi.js" — USGS feed fetching and GeoJSON feature normalization.
"src/components/" — Reusable UI components (Navbar, DisclaimerBanner, FilterPanel, EarthquakeTable, MagnitudeChip).
"src/context/EarthquakeContext.jsx" — Global state management for feeds, filters, and saved events.
"src/hooks/useLocalStorage.js" — Reusable persistent state hook synchronized with localStorage.
"src/pages/" — Route views (DashboardPage, EventDetailPage, SavedEventsPage, NotFoundPage).
"src/theme/theme.js" — Custom Material UI theme configuration.

    Setup and Run Instructions:
Install dependencies:
npm install

Start the development server:
npm run dev

Build for production:
npm run build

Preview the production build locally:
npm run preview


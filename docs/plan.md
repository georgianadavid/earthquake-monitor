 Project Plan: Earthquake Monitor

1. Initial Idea
    Problem: Public seismic feeds provide rich real-time data, but raw GeoJSON structures are difficult for everyday users to read, filter, and compare quickly.

    Intended Users: Students, researchers, and general users interested in exploring recent global seismic activity in a structured, readable format.

    Project Goals: Build a focused, accessible dashboard that transforms USGS GeoJSON feeds into a sortable, filterable table with detailed event views and local bookmarking, while clearly communicating that the tool is informational and not an emergency-warning system.

    Why Selected: USGS provides a reliable, unauthenticated public feed with well-defined spatial and temporal properties, making it ideal for practicing data transformation, table sorting, date formatting, and local persistence.

2. Scope
    Must-Have Features:
  - Fetch recent earthquake data from USGS GeoJSON feeds and display the feed generation timestamp.
  - Filter events by minimum magnitude, depth range, time window/date range, and location search text.
  - Sort table results by magnitude, depth, time, or location.
  - Dedicated event detail route displaying full seismic metadata and coordinates.
  - Save filter preferences and bookmarked/selected events in localStorage.
  - Clear informational disclaimer stating the app is not an emergency-warning service.
- **Optional Features:**
  - Feed timeframe switcher (Past Hour, Past Day, Past 7 Days).
  - Magnitude severity color-coded chips for quick visual scanning.
- Deliberately Left Out:
  - Interactive GIS/tile maps (avoiding heavy mapping library overhead in favor of an accessible, sortable table).
  - Push notifications, SMS alerts, user accounts, or custom backend services.

3. User Journey
1. User opens the "Dashboard", sees the informational disclaimer, feed update timestamp, and a table of recent earthquakes.
2. User adjusts filters (e.g., minimum magnitude 4.0, search text "Japan", or feed range "Past 7 Days"); filter preferences persist automatically in localStorage.
3. User sorts the table by magnitude or time and clicks an event row to inspect its "Detail Page" (/earthquake/:id).
4. User bookmarks important events and reviews them later on the "Saved Events (/saved)" route, with personal notes or removal options.
5. Navigating to an unknown URL renders a helpful "Not Found"  page with a link back to the dashboard.

 4. Application Structure
    Routes (React Router):
  - "DashboardPage": Feed selector, filter bar, summary metrics, and sortable earthquake table.
  - "/earthquake/:id"-> "EventDetailPage": Detailed breakdown of a single seismic event (coordinates, depth, magnitude scale, felt reports, USGS link, bookmark toggle).
  - "/saved —> "SavedEventsPage": List of locally bookmarked earthquakes with ability to add/edit personal notes or clear saved items.
  - "*" —>"NotFoundPage": Accessible 404 fallback screen.

    Folder Structure:
  - "src/api/" —> "usgsApi.js" (fetching and normalizing GeoJSON into clean event objects).
  - "src/components/" —> "Navbar.jsx", "DisclaimerBanner.jsx", "FilterPanel.jsx", "EarthquakeTable.jsx", "MagnitudeChip.jsx".
  - "src/context/" —> "EarthquakeContext.js" (shared earthquake data, loading/error states, filter preferences, and saved events).
  - "src/hooks/" —> "useLocalStorage.js" (reusable persistent state hook).
  - "src/pages/" —> "DashboardPage.jsx", "EventDetailPage.jsx", "SavedEventsPage.jsx", "NotFoundPage.jsx.
  - "src/theme/" —> "theme.js" (custom Material UI theme).

 5. Data Model
Normalized Earthquake Event object transformed from USGS GeoJSON `feature`:
id (string): Unique USGS event identifier (e.g., "us7000abcd").
title (string): Full event summary (e.g., "M 4.8 - 45 km WSW of Coquimbo, Chile").
place (string): Human-readable location description.
magnitude (number or null): Seismic magnitude value.
magType (string): Magnitude measurement scale (e.g., "mb", "ml", "mww").
time (number): Event occurrence timestamp in milliseconds (UTC).
updated (number): Last metadata update timestamp in milliseconds.
depth (number): Hypocenter depth in kilometers (geometry.coordinates[2]).
longitude (number): Geographic longitude (geometry.coordinates[0]).
latitude (number): Geographic latitude (geometry.coordinates[1]).
felt (number or null): Community felt report count.
tsunami (number): Tsunami flag (0 or 1).
status (string): Review status ("reviewed" or "automatic").
url (string): Official USGS event reference URL (e.g., "https://earthquake.usgs.gov/earthquakes/eventpage/us7000abcd").

LocalStorage structures:
- Saved Event Entry: { event: NormalizedEvent, note: string, savedAt: number }
- Filter Preferences: { feedRange: 'day' | 'week' | 'hour', minMagnitude: number, maxDepth: number, searchText: string, dateFrom: string }
- Validation Rules: Minimum magnitude clamped between "0" and "10"; maximum depth must be a positive number; personal notes trimmed before saving.

 6. Data Source
- API: USGS Earthquake Hazards Program GeoJSON Summary Feeds (`https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_day.geojson`, `all_hour.geojson`, `all_week.geojson`).
- Persistence: Browser "localStorage" via custom "useLocalStorage" hook for filter settings and bookmarked events.
- States Handled: Loading skeleton/spinner during fetch, empty state when filters match zero events, success state with feed metadata timestamp, and error state with retry action and "AbortController" cleanup.

 7. Interface Plan
- Layout: Responsive Material UI "AppBar" navigation with links to Dashboard and Saved Events (showing saved count badge), "Container" main layout, and mobile-friendly horizontal scrolling "TableContainer".
- MUI Components: `AppBar`, `Toolbar`, `Container`, `Paper`, `Table`, `TableHead`, `TableBody`, `TableRow`, `TableCell`, `TableSortLabel`, `TextField`, `Slider`, `Select`, `MenuItem`, `Chip`, `Alert`, `Card`, `CardContent`, `Button`, `IconButton`, `Skeleton`, `Snackbar`.

8. Accessibility Plan
- Semantic HTML landmarks (<header>, <nav>, <main>).
- Explicit visible "label" props on all MUI "TextField", "Select", and "Slider" controls.
- Descriptive "aria-label" attributes on icon-only buttons (bookmark toggle, delete note, retry).
- Keyboard-navigable table headers (TableSortLabel) and visible focus outlines.
- Color contrast compliant with Material UI palette standards; magnitude severity communicates via both text (M 5.4) and color.

9. Testing Plan
- Verify fresh clone setup (npm install -> npm run dev -> npm run build).
- Test GeoJSON normalization when optional fields (felt, mag, place) are "null".
- Test rapid feed switching (`Past Hour` -> `Past Day` -> `Past 7 Days`) to ensure `AbortController` prevents race conditions.
- Test filter combinations (magnitude + depth + text + date) and verify persistence across page reloads.
- Test bookmarking an event, adding a note, refreshing the browser, and navigating directly to `/earthquake/:id` and an invalid route `/unknown`.

 10. Task Breakdown
1. Scaffold Vite + React project, install MUI and React Router, create `docs/plan.md`.
2. Configure custom MUI theme, `useLocalStorage` hook, USGS API service, and `EarthquakeContext`.
3. Build reusable UI components (`Navbar`, `DisclaimerBanner`, `FilterPanel`, `EarthquakeTable`).
4. Implement route pages (`DashboardPage`, `EventDetailPage`, `SavedEventsPage`, `NotFoundPage`).
5. Write comprehensive `README.md`, run production build checks, and capture desktop/mobile screenshots.

 11. Changes During Development
    Added MUI TablePagination (15, 25, or 50 rows per page) to EarthquakeTable.jsx and React useDeferredValue in DashboardPage.jsx to prevent UI lag when filtering large 7-day USGS feeds (2,000+ events).
    Used .jsx extension for EarthquakeContext.jsx to cleanly support JSX provider rendering in Vite.

12. Completion Evidence
    Desktop dashboard and filtering view: docs/screenshots/desktop.png
    Mobile responsive layout view: docs/screenshots/mobile.png
    Production build verified successfully via npm run build with zero errors, and cross-device testing completed on desktop Chrome and mobile browser.
# Movie Database (TMDB) – Final Project

A responsive web application built with **HTML, CSS, and JavaScript** that fetches and displays movie and person data from **The Movie Database (TMDB) API**.

---

## Features

- **Top Rated movies (Top 10)** loaded automatically on page load
  - Displays **movie title and release date only**
- **Popular movies (Top 10)** displayed via button click
  - Displays **movie title and release date only**
- **Movie search**
  - Displays title, release date, and overview (description)
- **Person search**
  - Displays name, known-for department, and top 3 known-for movies or TV shows
- **Error handling**
  - Offline message when no internet connection is available
  - Timeout and request failure messages
  - “No results found” feedback for empty searches
- **Fallback images** for missing posters or profile images
- **Responsive layout** supporting both desktop and mobile devices

---

## Tech Stack

- HTML
- CSS
- JavaScript
- **Axios** – handling HTTP requests
- **Underscore.js** – templating and utility functions
- **TMDB API** – external data source

---

## How to Run

1. Open the project folder in **VS Code**
2. Start a local server (recommended):
   - Use the **Live Server** extension → “Open with Live Server”
3. The application will automatically load **Top Rated movies** on start

---

## Project Structure

- `index.html` – application structure and markup
- `style.css` – styling, layout, and responsive design
- `main.js` – API communication, event handling, and rendering logic using Underscore templates

---

## Notes

- Follows **separation of concerns** by keeping HTML, CSS, and JavaScript in separate files
- Uses **different rendering templates** for:
  - Top Rated / Popular lists (title + release date only)
  - Movie search results (includes description)
  - Person search results (known-for information and top 3 titles)
- Handles missing or incomplete data gracefully (e.g. missing images, unknown dates, empty known-for lists)

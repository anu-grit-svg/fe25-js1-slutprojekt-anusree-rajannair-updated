import { FALLBACK_IMAGE } from "./config.public.js";

/* DOM */
const resultsEl = document.getElementById("results");
const statusEl = document.getElementById("status");
const loadingEl = document.getElementById("loading");

const topRatedBtnEl = document.getElementById("topRatedBtn");
const popularBtnEl = document.getElementById("popularBtn");

/* helpers */
function formatDate(dateStr) {
  return dateStr || "Unknown";
}

function getImageUrl(path) {
  return path ? `https://image.tmdb.org/t/p/w500${path}` : FALLBACK_IMAGE;
}

function safeText(str) {
  return String(str || "").replace(/[&<>"']/g, (m) => {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" };
    return map[m];
  });
}

/* exported UI funcs */
export function setLoading(isLoading) {
  if (!loadingEl) return;
  loadingEl.classList.toggle("hidden", !isLoading);
}

export function setStatus(message, type = "info") {
  if (!statusEl) return;

  if (!message) {
    statusEl.classList.add("hidden");
    statusEl.textContent = "";
    statusEl.dataset.type = "";
    return;
  }

  statusEl.classList.remove("hidden");
  statusEl.textContent = message;
  statusEl.dataset.type = type;
}

export function clearResults() {
  resultsEl.innerHTML = "";
}

export function setActiveTab(active) {
  topRatedBtnEl?.classList.toggle("is-active", active === "top");
  popularBtnEl?.classList.toggle("is-active", active === "popular");
}

/* underscore templates (underscore from CDN is window._) */
const tplSection = window._.template(`
  <section class="section">
    <h2 class="section__title"><%- title %></h2>
    <div class="grid"><%= itemsHtml %></div>
  </section>
`);

const tplCardTopMovie = window._.template(`
  <article class="card">
    <div class="card__imgWrap">
      <img class="card__img" src="<%- img %>" alt="<%- title %>"
        onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}'" />
    </div>
    <div class="card__body">
      <h3 class="card__title"><%- title %></h3>
      <p class="card__meta">Release: <%- release %></p>
    </div>
  </article>
`);

const tplMovieCard = window._.template(`
  <article class="card">
    <div class="card__imgWrap">
      <img class="card__img" src="<%- img %>" alt="<%- alt %>"
        onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}'" />
    </div>
    <div class="card__body">
      <h3 class="card__title"><%- title %></h3>
      <p class="card__meta">Release: <%- release %></p>
      <p class="card__desc"><%- desc %></p>
    </div>
  </article>
`);

const tplPersonCard = window._.template(`
  <article class="card">
    <div class="card__imgWrap">
      <img class="card__img" src="<%- img %>" alt="<%- alt %>"
        onerror="this.onerror=null;this.src='${FALLBACK_IMAGE}'" />
    </div>
    <div class="card__body">
      <h3 class="card__title"><%- name %></h3>
      <p class="card__meta"><strong>Known for:</strong> <%- dept %></p>
      <p class="card__meta"><strong>Top 3:</strong></p>
      <ul class="personTop__list"><%= top3Html %></ul>
    </div>
  </article>
`);

function renderSection({ title, itemsHtml }) {
  resultsEl.insertAdjacentHTML("beforeend", tplSection({ title, itemsHtml }));
}

/* Renders */
export function renderTopList(movies, heading) {
  clearResults();

  if (!movies || movies.length === 0) {
    setStatus("No movies found.", "info");
    return;
  }

  setStatus("");

  const itemsHtml = movies.slice(0, 10).map((m) => {
    const title = safeText(m.title || "No title");
    const release = formatDate(m.release_date);

    return tplCardTopMovie({
      img: getImageUrl(m.poster_path),
      title,
      release,
    });
  }).join("");

  renderSection({ title: `${heading} - Top 10`, itemsHtml });
}

export function renderSearchMovies(movies, query) {
  clearResults();

  if (!movies || movies.length === 0) {
    setStatus(`No movie results for "${query}".`, "info");
    return;
  }

  setStatus("");

  const itemsHtml = movies.slice(0, 20).map((m) => {
    const title = safeText(m.title || "No title");
    const desc = safeText(m.overview || "No description");

    return tplMovieCard({
      img: getImageUrl(m.poster_path),
      alt: title,
      title,
      release: formatDate(m.release_date),
      desc,
    });
  }).join("");

  renderSection({ title: `Search results (Movie): "${query}"`, itemsHtml });
}

export function renderPeople(people, query) {
  clearResults();

  if (!people || people.length === 0) {
    setStatus(`No people results for "${query}".`, "info");
    return;
  }

  setStatus("");

  const itemsHtml = people.slice(0, 20).map((p) => {
    const name = safeText(p.name || "No name");
    const dept = safeText(p.known_for_department || "Unknown");

    const knownFor = Array.isArray(p.known_for) ? p.known_for.slice(0, 3) : [];

    const top3Html =
      knownFor.length > 0
        ? knownFor.map((k) => {
            const label = k.media_type === "tv" ? "TV" : "Movie";
            const t = safeText(k.title || k.name || "Unknown");
            return `<li>${window._.escape(label)}: ${window._.escape(t)}</li>`;
          }).join("")
        : `<li>No information</li>`;

    return tplPersonCard({
      img: getImageUrl(p.profile_path),
      alt: name,
      name,
      dept,
      top3Html,
    });
  }).join("");

  renderSection({ title: `Search results (Person): "${query}"`, itemsHtml });
}

/* Error handling */
export function handleError(err, fallbackMessage) {
  if (err?.code === "OFFLINE") {
    setStatus("You are offline. Please check your internet connection.", "error");
    clearResults();
    return;
  }

  if (err?.code === "ECONNABORTED" || String(err?.message || "").toLowerCase().includes("timeout")) {
    setStatus("Request timed out. Please try again.", "error");
    clearResults();
    return;
  }

  if (err?.response?.status === 401) {
    setStatus("API key error (401). Check your TMDB key.", "error");
    clearResults();
    return;
  }

  setStatus(fallbackMessage, "error");
  clearResults();
}

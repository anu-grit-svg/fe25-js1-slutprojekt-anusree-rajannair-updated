import {
  fetchTopRatedApi,
  fetchPopularApi,
  searchMoviesApi,
  searchPeopleApi,
} from "./api.js";

import {
  setLoading,
  setStatus,
  setActiveTab,
  renderTopList,
  renderSearchMovies,
  renderPeople,
  handleError,
  clearResults,
} from "./ui.js";

console.log("JS connected (modules)");

/* DOM */
const searchFormEl = document.getElementById("searchForm");
const searchInputEl = document.getElementById("searchInput");
const topRatedBtnEl = document.getElementById("topRatedBtn");
const popularBtnEl = document.getElementById("popularBtn");

function getSelectedType() {
  return document.querySelector('input[name="type"]:checked')?.value || "movie";
}

/* actions */
async function fetchTopRated() {
  setActiveTab("top");
  clearResults();
  setLoading(true);
  setStatus("");

  try {
    const res = await fetchTopRatedApi();
    renderTopList(res.data.results, "Top Rated");
  } catch (err) {
    handleError(err, "Failed to load top rated movies.");
  } finally {
    setLoading(false);
  }
}

async function fetchPopular() {
  setActiveTab("popular");
  clearResults();
  setLoading(true);
  setStatus("");

  try {
    const res = await fetchPopularApi();
    renderTopList(res.data.results, "Popular");
  } catch (err) {
    handleError(err, "Failed to load popular movies.");
  } finally {
    setLoading(false);
  }
}

async function searchMovies(query) {
  clearResults();
  setLoading(true);
  setStatus("");

  try {
    const res = await searchMoviesApi(query);
    renderSearchMovies(res.data.results, query);
  } catch (err) {
    handleError(err, "Movie search failed.");
  } finally {
    setLoading(false);
  }
}

async function searchPeople(query) {
  clearResults();
  setLoading(true);
  setStatus("");

  try {
    const res = await searchPeopleApi(query);
    renderPeople(res.data.results, query);
  } catch (err) {
    handleError(err, "People search failed.");
  } finally {
    setLoading(false);
  }
}

/* listeners */
topRatedBtnEl.addEventListener("click", fetchTopRated);
popularBtnEl.addEventListener("click", fetchPopular);

searchFormEl.addEventListener("submit", (e) => {
  e.preventDefault();

  const query = searchInputEl.value.trim();
  if (!query) {
    setStatus("Please enter a search term.", "error");
    clearResults();
    return;
  }

  const type = getSelectedType();
  if (type === "person") searchPeople(query);
  else searchMovies(query);
});

window.addEventListener("offline", () =>
  setStatus("You are offline. Please check your internet connection.", "error")
);

window.addEventListener("online", () => {
  setStatus("Back online.", "success");
  setTimeout(() => setStatus(""), 1200);
});

window.addEventListener("DOMContentLoaded", fetchTopRated);

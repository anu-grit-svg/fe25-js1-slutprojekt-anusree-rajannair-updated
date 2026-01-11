import { API_KEY, BASE_URL } from "./config.public.js";

function isOffline() {
  return !navigator.onLine;
}

export async function apiGet(path, params = {}) {
  if (isOffline()) {
    const err = new Error("OFFLINE");
    err.code = "OFFLINE";
    throw err;
  }

  return window.axios.get(`${BASE_URL}${path}`, {
    params: { api_key: API_KEY, language: "en-US", ...params },
    timeout: 12000,
  });
}

export async function fetchTopRatedApi() {
  return apiGet("/movie/top_rated", { page: 1 });
}

export async function fetchPopularApi() {
  return apiGet("/movie/popular", { page: 1 });
}

export async function searchMoviesApi(query) {
  return apiGet("/search/movie", { query, page: 1, include_adult: false });
}

export async function searchPeopleApi(query) {
  return apiGet("/search/person", { query, page: 1, include_adult: false });
}

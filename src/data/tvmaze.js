const API_BASE = "https://api.tvmaze.com";
let showsRequest;
const showRequests = new Map();

export const fallbackPoster = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='450' viewBox='0 0 300 450'%3E%3Crect width='300' height='450' fill='%2322222e'/%3E%3Ctext x='50%25' y='50%25' fill='white' font-family='Arial' font-size='20' text-anchor='middle'%3ENo poster available%3C/text%3E%3C/svg%3E";

export function normalizeShow(show) {
  const description = show.summary
    ? show.summary.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim()
    : "";

  return {
    id: show.id,
    title: show.name || "Untitled show",
    genres: Array.isArray(show.genres) ? show.genres : [],
    rating: show.rating?.average ?? null,
    poster: show.image?.medium || "",
    description: description || "Summary not available.",
    year: show.premiered ? show.premiered.slice(0, 4) : "Year unknown",
  };
}

async function getJson(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) {
    throw new Error(`TVMaze request failed with status ${response.status}`);
  }
  return response.json();
}

export function getShows() {
  if (!showsRequest) {
    showsRequest = getJson(`${API_BASE}/shows`)
      .then((shows) => {
        if (!Array.isArray(shows)) throw new Error("TVMaze returned an invalid show list");
        return shows.map(normalizeShow);
      })
      .catch((error) => {
        showsRequest = null;
        throw error;
      });
  }
  return showsRequest;
}

export async function searchShows(query) {
  const results = await getJson(`${API_BASE}/search/shows?q=${encodeURIComponent(query)}`);
  if (!Array.isArray(results)) throw new Error("TVMaze returned invalid search results");
  return results.map((result) => normalizeShow(result.show));
}

export function getShow(id) {
  const key = String(id);
  if (!showRequests.has(key)) {
    const request = getJson(`${API_BASE}/shows/${encodeURIComponent(key)}`)
      .then(normalizeShow)
      .catch((error) => {
        showRequests.delete(key);
        throw error;
      });
    showRequests.set(key, request);
  }
  return showRequests.get(key);
}

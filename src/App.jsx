import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Link,
  Route,
  Routes,
  useNavigate,
  useParams,
} from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShowRow from "./components/ShowRow";
import ShowModal from "./components/ShowModal";
import StarRating from "./components/StarRating";
import WatchlistPage from "./pages/WatchlistPage";
import { fallbackPoster, getShow, getShows, searchShows } from "./data/tvmaze";
import { WatchlistProvider, useWatchlist } from "./context/WatchlistContext";
import "./App.css";

const genres = ["All", "Trending", "Drama", "Comedy", "Science-Fiction", "Sci-Fi"];

function AppRoutes() {
  const navigate = useNavigate();
  const { watchlist } = useWatchlist();
  const [previewShow, setPreviewShow] = useState(null);
  const openShow = (show) => navigate(`/show/${show.id}`);

  return (
    <>
      <Navbar watchlistCount={watchlist.length} />
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              watchlist={watchlist}
              onSelect={openShow}
              onPreview={setPreviewShow}
            />
          }
        />
        <Route
          path="/watchlist"
          element={<WatchlistPage onSelect={openShow} onPreview={setPreviewShow} />}
        />
        <Route path="/show/:id" element={<ShowDetailsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <ShowModal show={previewShow} onClose={() => setPreviewShow(null)} />
    </>
  );
}

function HomePage({ watchlist, onSelect, onPreview }) {
  const [shows, setShows] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [searchText, setSearchText] = useState("");
  const [searchResults, setSearchResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [searching, setSearching] = useState(false);
  const [error, setError] = useState("");
  const [searchError, setSearchError] = useState("");

  useEffect(() => {
    let active = true;
    getShows()
      .then((loadedShows) => {
        if (active) setShows(loadedShows);
      })
      .catch(() => {
        if (active) {
          setError("We couldn't load shows. Check your connection and try again.");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const handleSearch = async (event) => {
    event.preventDefault();
    const query = searchText.trim();
    setSearchError("");
    if (!query) {
      setSearchResults(null);
      setSelectedGenre("All");
      return;
    }

    setSearching(true);
    try {
      setSearchResults(await searchShows(query));
      setSelectedGenre("All");
    } catch {
      setSearchError("Search is unavailable right now. Please try again.");
    } finally {
      setSearching(false);
    }
  };

  const sourceShows = searchResults ?? shows;
  const visibleShows = sourceShows.filter((show, index) => {
    if (selectedGenre === "All") return true;
    if (selectedGenre === "Trending") return index < 12;
    return show.genres.includes(selectedGenre)
      || (selectedGenre === "Sci-Fi" && show.genres.includes("Science-Fiction"))
      || (selectedGenre === "Science-Fiction" && show.genres.includes("Sci-Fi"));
  });
  const isSearching = searchResults !== null;

  return (
    <>
      <Hero />
      <main>
        <form className="search-form" onSubmit={handleSearch} role="search">
          <label className="sr-only" htmlFor="show-search">Search TV shows</label>
          <input
            id="show-search"
            type="search"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            placeholder="Search TV shows..."
          />
          <button type="submit" disabled={searching}>
            {searching ? "Searching..." : "Search"}
          </button>
          {isSearching && (
            <button
              type="button"
              className="secondary-button"
              onClick={() => {
                setSearchResults(null);
                setSearchText("");
                setSelectedGenre("All");
              }}
            >
              Clear
            </button>
          )}
        </form>

        <div className="genre-filters" aria-label="Filter by genre">
          {genres.map((genre) => (
            <button
              key={genre}
              type="button"
              aria-pressed={selectedGenre === genre}
              className={selectedGenre === genre ? "active" : ""}
              onClick={() => setSelectedGenre(genre)}
            >
              {genre}
            </button>
          ))}
        </div>

        {loading && <p className="status-message" role="status">Loading shows...</p>}
        {!loading && error && (
          <div className="status-message error-message" role="alert">
            <p>{error}</p>
            <button type="button" onClick={() => window.location.reload()}>Retry</button>
          </div>
        )}
        {!loading && !error && (
          <>
            <section id="watchlist">
              <ShowRow
                title={`My Watchlist (${watchlist.length})`}
                shows={watchlist}
                onSelect={onSelect}
                onPreview={onPreview}
              />
              {watchlist.length === 0 && (
                <p className="empty-watchlist">No shows yet. Add a show to your watchlist.</p>
              )}
            </section>

            {searchError && (
              <p className="status-message error-message" role="alert">{searchError}</p>
            )}
            {searching && <p className="status-message" role="status">Searching shows...</p>}
            {!searching && !searchError && visibleShows.length === 0 && (
              <p className="status-message" role="status">No results found.</p>
            )}
            {!searching && !searchError && visibleShows.length > 0
              && (isSearching || selectedGenre !== "All") && (
                <ShowRow
                  title={isSearching ? "Search Results" : selectedGenre}
                  shows={visibleShows}
                  onSelect={onSelect}
                  onPreview={onPreview}
                />
              )}
            {!isSearching && selectedGenre === "All" && (
              <>
                <ShowRow
                  title="Trending Now"
                  shows={shows.slice(0, 12)}
                  onSelect={onSelect}
                  onPreview={onPreview}
                />
                <ShowRow
                  title="Comedy"
                  shows={shows.filter((show) => show.genres.includes("Comedy")).slice(0, 12)}
                  onSelect={onSelect}
                  onPreview={onPreview}
                />
                <ShowRow
                  title="Drama"
                  shows={shows.filter((show) => show.genres.includes("Drama")).slice(0, 12)}
                  onSelect={onSelect}
                  onPreview={onPreview}
                />
                <ShowRow
                  title="Science-Fiction"
                  shows={shows.filter((show) =>
                    show.genres.includes("Science-Fiction") || show.genres.includes("Sci-Fi")
                  ).slice(0, 12)}
                  onSelect={onSelect}
                  onPreview={onPreview}
                />
                <ShowRow
                  title="All Shows"
                  shows={shows}
                  onSelect={onSelect}
                  onPreview={onPreview}
                />
              </>
            )}
          </>
        )}
      </main>
    </>
  );
}

function ShowDetailsPage() {
  const { id } = useParams();
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();
  const [details, setDetails] = useState({ id: null, show: null, loading: true, error: "" });
  const inList = isInWatchlist(Number(id)) || isInWatchlist(id);

  useEffect(() => {
    let active = true;
    getShow(id)
      .then((show) => {
        if (active) setDetails({ id, show, loading: false, error: "" });
      })
      .catch(() => {
        if (active) {
          setDetails({
            id,
            show: null,
            loading: false,
            error: "We couldn't load this show. Please try again.",
          });
        }
      });

    return () => {
      active = false;
    };
  }, [id]);

  if (details.id !== id || details.loading) {
    return <main><p className="status-message" role="status">Loading show details...</p></main>;
  }
  if (details.error) {
    return (
      <main className="detail-page">
        <p className="status-message error-message" role="alert">{details.error}</p>
        <Link className="back-link" to="/">Back to shows</Link>
      </main>
    );
  }
  if (!details.show) return <main><p className="status-message">Show not found.</p></main>;

  const show = details.show;
  return (
    <main className="detail-page">
      <Link className="back-link" to="/">← Back to shows</Link>
      <article className="show-details">
        <img
          className="detail-poster"
          src={show.poster || fallbackPoster}
          alt={`${show.title} poster`}
          onError={(event) => {
            event.currentTarget.src = fallbackPoster;
            event.currentTarget.onerror = null;
          }}
        />
        <div className="detail-copy">
          <h1>{show.title}</h1>
          <p><strong>Genres:</strong> {show.genres.length ? show.genres.join(", ") : "No genres listed"}</p>
          <p><strong>Rating:</strong> {show.rating ?? "Not rated"}</p>
          <p><strong>Summary:</strong> {show.description}</p>
          <StarRating showId={show.id} />
          <button
            type="button"
            onClick={() =>
              inList ? removeFromWatchlist(show.id) : addToWatchlist(show)
            }
          >
            {inList ? "Remove from Watchlist" : "Add to Watchlist"}
          </button>
        </div>
      </article>
    </main>
  );
}

function NotFoundPage() {
  return (
    <main className="detail-page">
      <p className="status-message">Page not found.</p>
      <Link className="back-link" to="/">Back to home</Link>
    </main>
  );
}

function App() {
  return (
    <WatchlistProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </WatchlistProvider>
  );
}

export default App;

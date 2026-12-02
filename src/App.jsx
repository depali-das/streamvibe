import { useEffect, useState } from "react";
import { Link, Route, Routes, useNavigate, useParams } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShowRow from "./components/ShowRow";
import ShowModal from "./components/ShowModal";
import { fallbackPoster, getShow, getShows, searchShows } from "./data/tvmaze";
import "./App.css";

const genres = ["All", "Trending", "Drama", "Comedy", "Science-Fiction", "Sci-Fi"];

function App() {
  const [watchlist, setWatchlist] = useState([]);
  const toggleWatchlist = (show) => {
    setWatchlist((current) =>
      current.some((item) => item.id === show.id)
        ? current.filter((item) => item.id !== show.id)
        : [...current, show]
    );
  };

  return (
    <>
      <Navbar watchlistCount={watchlist.length} />
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              watchlist={watchlist}
              onToggleWatchlist={toggleWatchlist}
            />
          }
        />
        <Route
          path="/show/:id"
          element={
            <ShowDetailsPage
              watchlist={watchlist}
              onToggleWatchlist={toggleWatchlist}
            />
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  );
}

function HomePage({ watchlist, onToggleWatchlist }) {
  const navigate = useNavigate();
  const [shows, setShows] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [searchText, setSearchText] = useState("");
  const [searchResults, setSearchResults] = useState(null);
  const [previewShow, setPreviewShow] = useState(null);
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
  const visibleShows = sourceShows.filter((show) => {
    if (selectedGenre === "All") return true;
    if (selectedGenre === "Trending") return sourceShows.indexOf(show) < 12;
    return show.genres.includes(selectedGenre)
      || (selectedGenre === "Sci-Fi" && show.genres.includes("Science-Fiction"));
  });
  const isSearching = searchResults !== null;

  const openShow = (show) => navigate(`/show/${show.id}`);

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
                onSelect={openShow}
                onPreview={setPreviewShow}
                onToggleWatchlist={onToggleWatchlist}
                watchlist={watchlist.map((show) => show.id)}
              />
              {watchlist.length === 0 && (
                <p className="empty-watchlist">No shows yet. Add a show to your watchlist.</p>
              )}
            </section>

            {searchError && <p className="status-message error-message" role="alert">{searchError}</p>}
            {searching && <p className="status-message" role="status">Searching shows...</p>}
            {!searching && !searchError && visibleShows.length === 0 && (
              <p className="status-message" role="status">No results found.</p>
            )}
            {!searching && !searchError && visibleShows.length > 0
              && (isSearching || selectedGenre !== "All") && (
              <ShowRow
                title={isSearching ? "Search Results" : selectedGenre === "All" ? "Popular Shows" : selectedGenre}
                shows={visibleShows}
                onSelect={openShow}
                onPreview={setPreviewShow}
                onToggleWatchlist={onToggleWatchlist}
                watchlist={watchlist.map((show) => show.id)}
              />
            )}
            {!isSearching && selectedGenre === "All" && (
              <>
                <ShowRow
                  title="Trending Now"
                  shows={shows.slice(0, 12)}
                  onSelect={openShow}
                  onPreview={setPreviewShow}
                  onToggleWatchlist={onToggleWatchlist}
                  watchlist={watchlist.map((show) => show.id)}
                />
                <ShowRow
                  title="Comedy"
                  shows={shows.filter((show) => show.genres.includes("Comedy")).slice(0, 12)}
                  onSelect={openShow}
                  onPreview={setPreviewShow}
                  onToggleWatchlist={onToggleWatchlist}
                  watchlist={watchlist.map((show) => show.id)}
                />
                <ShowRow
                  title="Drama"
                  shows={shows.filter((show) => show.genres.includes("Drama")).slice(0, 12)}
                  onSelect={openShow}
                  onPreview={setPreviewShow}
                  onToggleWatchlist={onToggleWatchlist}
                  watchlist={watchlist.map((show) => show.id)}
                />
                <ShowRow
                  title="Science-Fiction"
                  shows={shows.filter((show) => show.genres.includes("Science-Fiction")).slice(0, 12)}
                  onSelect={openShow}
                  onPreview={setPreviewShow}
                  onToggleWatchlist={onToggleWatchlist}
                  watchlist={watchlist.map((show) => show.id)}
                />
                <ShowRow
                  title="All Shows"
                  shows={shows}
                  onSelect={openShow}
                  onPreview={setPreviewShow}
                  onToggleWatchlist={onToggleWatchlist}
                  watchlist={watchlist.map((show) => show.id)}
                />
              </>
            )}
          </>
        )}
      </main>
      <ShowModal
        show={previewShow}
        onClose={() => setPreviewShow(null)}
        onToggleWatchlist={onToggleWatchlist}
        isInWatchlist={previewShow
          ? watchlist.some((item) => item.id === previewShow.id)
          : false}
      />
    </>
  );
}

function ShowDetailsPage({ watchlist, onToggleWatchlist }) {
  const { id } = useParams();
  const [details, setDetails] = useState({ id: null, show: null, loading: true, error: "" });
  const isInWatchlist = watchlist.some((item) => item.id === Number(id));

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
  const show = details.show;
  if (!show) return <main><p className="status-message">Show not found.</p></main>;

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
          <button type="button" onClick={() => onToggleWatchlist(show)}>
            {isInWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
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

export default App;

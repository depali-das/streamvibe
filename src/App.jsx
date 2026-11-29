import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShowRow from "./components/ShowRow";
import ShowModal from "./components/ShowModal";
import { shows } from "./data/shows";
import "./App.css";

function App() {
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedShow, setSelectedShow] = useState(null);
  const [watchlist, setWatchlist] = useState([]);

  const genres = ["All", ...new Set(shows.map((s) => s.genre))];

  const filteredShows = selectedGenre === "All"
    ? shows
    : shows.filter((s) => s.genre === selectedGenre);

  const watchlistShows = shows.filter((s) => watchlist.includes(s.id));

  const toggleWatchlist = (id) => {
    setWatchlist((prev) =>
      prev.includes(id)
        ? prev.filter((showId) => showId !== id)
        : [...prev, id]
    );
  };

  const trendingShows = shows.filter((s) => s.genre === "Trending");
  const comedyShows = shows.filter((s) => s.genre === "Comedy");
  const dramaShows = shows.filter((s) => s.genre === "Drama");
  const sciFiShows = shows.filter((s) => s.genre === "Sci-Fi");

  return (
    <div>
      <Navbar watchlistCount={watchlist.length} />
      <Hero />

      {/* Genre Buttons */}
      <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", padding: "16px" }}>
        {genres.map((genre) => (
          <button
            key={genre}
            onClick={() => setSelectedGenre(genre)}
            style={{
              padding: "6px 16px",
              borderRadius: "20px",
              border: "none",
              cursor: "pointer",
              background: selectedGenre === genre ? "#e50914" : "#333",
              color: "#fff",
            }}
          >
            {genre}
          </button>
        ))}
      </div>

      {/* My Watchlist Row */}
      <ShowRow
        title={`My Watchlist (${watchlist.length})`}
        shows={watchlistShows}
        onSelect={setSelectedShow}
        onToggleWatchlist={toggleWatchlist}
        watchlist={watchlist}
      />
      {watchlist.length === 0 && (
        <p style={{ padding: "0 16px", color: "#aaa" }}>
          No shows yet. Add a show to your watchlist.
        </p>
      )}

      {/* Genre filter onujayi shows */}
      {selectedGenre === "All" ? (
        <>
          <ShowRow title="Trending Now" shows={trendingShows} onSelect={setSelectedShow} onToggleWatchlist={toggleWatchlist} watchlist={watchlist} />
          <ShowRow title="Comedy" shows={comedyShows} onSelect={setSelectedShow} onToggleWatchlist={toggleWatchlist} watchlist={watchlist} />
          <ShowRow title="Drama" shows={dramaShows} onSelect={setSelectedShow} onToggleWatchlist={toggleWatchlist} watchlist={watchlist} />
          <ShowRow title="Sci-Fi" shows={sciFiShows} onSelect={setSelectedShow} onToggleWatchlist={toggleWatchlist} watchlist={watchlist} />
        </>
      ) : (
        <ShowRow title={selectedGenre} shows={filteredShows} onSelect={setSelectedShow} onToggleWatchlist={toggleWatchlist} watchlist={watchlist} />
      )}

      {/* Modal */}
      <ShowModal
        show={selectedShow}
        onClose={() => setSelectedShow(null)}
        onToggleWatchlist={toggleWatchlist}
        isInWatchlist={selectedShow ? watchlist.includes(selectedShow.id) : false}
      />
    </div>
  );
}

export default App;
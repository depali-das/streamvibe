import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ShowRow from "./components/ShowRow";
import ShowModal from "./components/ShowModal";
import WatchlistPage from "./pages/WatchlistPage";
import { shows } from "./data/shows";
import { WatchlistProvider, useWatchlist } from "./context/WatchlistContext";
import "./App.css";

function AppContent() {
  const [selectedGenre, setSelectedGenre] = useState("All");
  const [selectedShow, setSelectedShow] = useState(null);
  const { watchlist } = useWatchlist();

  const genres = ["All", ...new Set(shows.map((s) => s.genre))];

  const filteredShows =
    selectedGenre === "All"
      ? shows
      : shows.filter((s) => s.genre === selectedGenre);
  const savedShows = watchlist.map(
    (savedShow) => shows.find((show) => show.id === savedShow.id) || savedShow,
  );

  return (
    <div>
      <Navbar watchlistCount={watchlist.length} />

      <Routes>
        {/* Home Page */}
        <Route
          path="/"
          element={
            <>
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

              {/* My Watchlist Row - Home e preview */}
              <ShowRow
                title={`My Watchlist (${watchlist.length})`}
                shows={savedShows}
                onSelect={setSelectedShow}
              />
              {watchlist.length === 0 && (
                <p style={{ padding: "0 16px", color: "#aaa" }}>
                  No shows yet. Add a show to your watchlist.
                </p>
              )}

              {selectedGenre === "All" ? (
                ["Trending", "Comedy", "Drama", "Sci-Fi"].map((genre) => (
                  <ShowRow
                    key={genre}
                    title={genre === "Trending" ? "Trending Now" : genre}
                    shows={shows.filter((show) => show.genre === genre)}
                    onSelect={setSelectedShow}
                  />
                ))
              ) : (
                <ShowRow
                  title={selectedGenre}
                  shows={filteredShows}
                  onSelect={setSelectedShow}
                />
              )}
            </>
          }
        />

        {/* Watchlist Page */}
        <Route
          path="/watchlist"
          element={<WatchlistPage onSelect={setSelectedShow} />}
        />
      </Routes>

      {/* Modal sob page e kaj korbe */}
      <ShowModal
        show={selectedShow}
        onClose={() => setSelectedShow(null)}
      />
    </div>
  );
}

function App() {
  return (
    <WatchlistProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </WatchlistProvider>
  );
}

export default App;
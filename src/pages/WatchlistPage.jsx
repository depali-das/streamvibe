import { useWatchlist } from "../context/WatchlistContext";
import { shows } from "../data/shows";
import ShowRow from "../components/ShowRow";

function WatchlistPage({ onSelect }) {
  const { watchlist } = useWatchlist();
  const savedShows = watchlist.map(
    (savedShow) => shows.find((show) => show.id === savedShow.id) || savedShow,
  );

  return (
    <main className="watchlist-page">
      <h1>My Watchlist</h1>
      {savedShows.length > 0 ? (
        <ShowRow title={`${savedShows.length} saved shows`} shows={savedShows} onSelect={onSelect} />
      ) : (
        <p className="watchlist-empty">No shows yet. Add a show from Home to get started.</p>
      )}
    </main>
  );
}

export default WatchlistPage;

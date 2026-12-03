import { useWatchlist } from "../context/WatchlistContext";
import ShowRow from "../components/ShowRow";

function WatchlistPage({ onSelect, onPreview }) {
  const { watchlist } = useWatchlist();

  return (
    <main className="watchlist-page">
      <h1>My Watchlist</h1>
      {watchlist.length > 0 ? (
        <ShowRow
          title={`${watchlist.length} saved shows`}
          shows={watchlist}
          onSelect={onSelect}
          onPreview={onPreview}
        />
      ) : (
        <p className="watchlist-empty">No shows yet. Add a show from Home to get started.</p>
      )}
    </main>
  );
}

export default WatchlistPage;

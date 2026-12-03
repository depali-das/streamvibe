import { useWatchlist } from "../context/WatchlistContext";
import { fallbackPoster } from "../data/tvmaze";
import StarRating from "./StarRating";

function ShowCard({ show, onSelect, onPreview }) {
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();
  const inList = isInWatchlist(show.id);
  const genres = Array.isArray(show.genres)
    ? show.genres
    : show.genre
      ? [show.genre]
      : [];
  const title = show.title || show.name || "Untitled show";

  const toggleWatchlist = (event) => {
    event.stopPropagation();
    if (inList) {
      removeFromWatchlist(show.id);
    } else {
      addToWatchlist(show);
    }
  };

  return (
    <article className="show-card">
      <button
        className="show-card-details"
        type="button"
        onClick={() => onSelect(show)}
        aria-label={`View ${title} details`}
      >
        <img
          src={show.poster || show.image?.medium || show.image?.original || fallbackPoster}
          alt={`${title} poster`}
          loading="lazy"
          decoding="async"
          onError={(event) => {
            event.currentTarget.src = fallbackPoster;
            event.currentTarget.onerror = null;
          }}
        />
      </button>
      <div className="show-card-content">
        <h3>{title}</h3>
        <p className="show-card-meta">
          {genres.length ? genres.join(", ") : "No genres listed"}
          {" • ⭐ "}
          {show.rating ?? "Not rated"}
        </p>
        <div onClick={(event) => event.stopPropagation()}>
          <StarRating showId={show.id} />
        </div>
        <button
          className="watchlist-toggle"
          type="button"
          onClick={toggleWatchlist}
        >
          {inList ? "Remove from Watchlist" : "Add to Watchlist"}
        </button>
        {onPreview && (
          <button
            className="quick-view-button"
            type="button"
            onClick={() => onPreview(show)}
          >
            Quick view
          </button>
        )}
      </div>
    </article>
  );
}

export default ShowCard;

import { useEffect } from "react";
import { useWatchlist } from "../context/WatchlistContext";
import { fallbackPoster } from "../data/tvmaze";
import StarRating from "./StarRating";

function ShowModal({ show, onClose }) {
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();

  useEffect(() => {
    if (!show) return undefined;
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [show, onClose]);

  if (!show) return null;

  const inList = isInWatchlist(show.id);
  const title = show.title || show.name || "Untitled show";
  const genres = Array.isArray(show.genres)
    ? show.genres
    : show.genre
      ? [show.genre]
      : [];
  const poster = show.poster || show.image?.medium || show.image?.original || fallbackPoster;

  return (
    <div className="show-modal-backdrop" onClick={onClose}>
      <div
        className="show-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="show-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        <img
          className="show-modal-poster"
          src={poster}
          alt={`${title} poster`}
          onError={(event) => {
            event.currentTarget.src = fallbackPoster;
            event.currentTarget.onerror = null;
          }}
        />
        <h2 id="show-modal-title">{title}</h2>
        <p>
          {genres.length ? genres.join(", ") : "No genres listed"}
          {" • ⭐ "}
          {show.rating ?? "Not rated"}
        </p>
        <p className="show-modal-description">{show.description}</p>
        <StarRating showId={show.id} />
        <div className="show-modal-actions">
          <button
            className="watchlist-toggle"
            type="button"
            onClick={() =>
              inList ? removeFromWatchlist(show.id) : addToWatchlist(show)
            }
          >
            {inList ? "Remove from Watchlist" : "Add to Watchlist"}
          </button>
          <button className="modal-close" type="button" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default ShowModal;

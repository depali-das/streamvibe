import { useEffect } from "react";
import { useWatchlist } from "../context/WatchlistContext";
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
  const title = show.title || show.name;
  const poster = show.poster || show.image?.medium || show.image?.original;
  const genre = show.genre || (show.genres ? show.genres.join(", ") : "");

  return (
    <div className="show-modal-backdrop" onClick={onClose}>
      <div
        className="show-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="show-modal-title"
        onClick={(event) => event.stopPropagation()}
      >
        {poster && <img className="show-modal-poster" src={poster} alt="" />}
        <h2 id="show-modal-title">{title}</h2>
        <p>{genre} • ⭐ {show.rating}</p>
        <p className="show-modal-description">{show.description}</p>
        <StarRating showId={show.id} />
        <div className="show-modal-actions">
          <button
            className="watchlist-toggle"
            onClick={() => (inList ? removeFromWatchlist(show.id) : addToWatchlist(show))}
          >
            {inList ? "Remove from Watchlist" : "Add to Watchlist"}
          </button>
          <button className="modal-close" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

export default ShowModal;
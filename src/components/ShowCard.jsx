import { useWatchlist } from "../context/WatchlistContext";
import StarRating from "./StarRating";

function ShowCard({ show, onSelect }) {
  const { addToWatchlist, removeFromWatchlist, isInWatchlist } = useWatchlist();
  const inList = isInWatchlist(show.id);

  const title = show.title || show.name;
  const poster = show.poster || show.image?.medium || show.image?.original;
  const genre = show.genre || (show.genres ? show.genres.join(", ") : "");

  return (
    <div
      className="show-card"
      onClick={() => onSelect(show)}
      role="group"
    >
      <button className="show-card-details" aria-label={`View details for ${title}`}>
        <img src={poster} alt="" />
      </button>
      <div className="show-card-content">
        <h3>{title}</h3>
        <p className="show-card-meta">
          {genre} • ⭐ {show.rating}
        </p>

        <div onClick={(event) => event.stopPropagation()}>
          <StarRating showId={show.id} />
        </div>

        <button
          type="button"
          className="watchlist-toggle"
          onClick={(e) => {
            e.stopPropagation();
            if (inList) {
              removeFromWatchlist(show.id);
            } else {
              addToWatchlist(show);
            }
          }}
        >
          {inList ? "Remove from Watchlist" : "Add to Watchlist"}
        </button>
      </div>
    </div>
  );
}

export default ShowCard;
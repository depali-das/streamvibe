import { fallbackPoster } from "../data/tvmaze";

function ShowCard({ show, onSelect, onPreview, onToggleWatchlist, isInWatchlist }) {
  const showGenres = show.genres.length ? show.genres.join(", ") : "No genres listed";

  return (
    <article className="show-card">
      <button className="show-card-link" type="button" onClick={() => onSelect(show)} aria-label={`View ${show.title} details`}>
      <img
        src={show.poster || fallbackPoster}
        alt={`${show.title} poster`}
        loading="lazy"
        decoding="async"
        onError={(event) => {
          event.currentTarget.src = fallbackPoster;
          event.currentTarget.onerror = null;
        }}
      />
      <div style={{ padding: "10px" }}>
        <h3>{show.title}</h3>
        <p>{showGenres}</p>
        <p>⭐ {show.rating ?? "Not rated"}</p>
      </div>
      </button>
      <button
        className="watchlist-button"
        type="button"
        onClick={() => onToggleWatchlist(show)}
      >
        {isInWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
      </button>
      <button
        className="quick-view-button"
        type="button"
        onClick={() => onPreview(show)}
      >
        Quick view
      </button>
    </article>
  );
}

export default ShowCard;
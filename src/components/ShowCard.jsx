function ShowCard({ show, onSelect, onToggleWatchlist, isInWatchlist }) {
  return (
    <div onClick={() => onSelect(show)} style={{ cursor: "pointer", width: "200px", background: "#222", borderRadius: "8px", overflow: "hidden" }}>
      <img src={show.poster} alt={show.title} style={{ width: "100%", height: "280px", objectFit: "cover" }} />
      <div style={{ padding: "10px" }}>
        <h3>{show.title}</h3>
        <p>{show.genre} • ⭐ {show.rating}</p>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWatchlist(show.id);
          }}
          style={{ width: "100%", padding: "8px", marginTop: "8px", background: "#e50914", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}
        >
          {isInWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
        </button>
      </div>
    </div>
  );
}

export default ShowCard;
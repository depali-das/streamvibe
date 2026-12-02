import { useEffect } from "react";
import { fallbackPoster } from "../data/tvmaze";

function ShowModal({ show, onClose, onToggleWatchlist, isInWatchlist }) {
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose]);

  if (!show) return null;

  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 50, padding: "16px" }}>
      <div role="dialog" aria-modal="true" aria-labelledby="show-modal-title" onClick={(e) => e.stopPropagation()} style={{ background: "#222", color: "#fff", borderRadius: "12px", maxWidth: "500px", width: "100%", maxHeight: "calc(100vh - 32px)", overflowY: "auto", padding: "20px" }}>
        <img
          src={show.poster || fallbackPoster}
          alt={`${show.title} poster`}
          onError={(event) => {
            event.currentTarget.src = fallbackPoster;
            event.currentTarget.onerror = null;
          }}
          style={{ width: "100%", height: "clamp(140px, 35vh, 280px)", objectFit: "cover", borderRadius: "8px" }}
        />
        <h2 id="show-modal-title" style={{ marginTop: "12px" }}>{show.title}</h2>
        <p>{show.genres.length ? show.genres.join(", ") : "No genres listed"} • ⭐ {show.rating ?? "Not rated"}</p>
        <p style={{ marginTop: "10px" }}>{show.description}</p>
        <div style={{ display: "flex", gap: "8px", marginTop: "16px" }}>
          <button onClick={() => onToggleWatchlist(show)} style={{ flex: 1, padding: "10px", background: "#e50914", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer" }}>
            {isInWatchlist ? "Remove from Watchlist" : "Add to Watchlist"}
          </button>
          <button onClick={onClose} style={{ flex: 1, padding: "10px", background: "#555", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer" }}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default ShowModal;
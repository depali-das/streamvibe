import ShowCard from "./ShowCard";

function ShowRow({ title, shows, onSelect, onToggleWatchlist, watchlist }) {
  return (
    <div style={{ padding: "16px" }}>
      <h2>{title}</h2>
      <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
        {shows.map((show) => (
          <ShowCard
            key={show.id}
            show={show}
            onSelect={onSelect}
            onToggleWatchlist={onToggleWatchlist}
            isInWatchlist={watchlist.includes(show.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default ShowRow;
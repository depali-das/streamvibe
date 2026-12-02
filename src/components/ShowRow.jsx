import ShowCard from "./ShowCard";

function ShowRow({ title, shows, onSelect, onPreview, onToggleWatchlist, watchlist }) {
  return (
    <section className="row-section">
      <h2>{title}</h2>
      <div className="show-row">
        {shows.map((show) => (
          <ShowCard
            key={show.id}
            show={show}
            onSelect={onSelect}
            onPreview={onPreview}
            onToggleWatchlist={onToggleWatchlist}
            isInWatchlist={watchlist.includes(show.id)}
          />
        ))}
      </div>
    </section>
  );
}

export default ShowRow;
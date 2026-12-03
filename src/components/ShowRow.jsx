import ShowCard from "./ShowCard";

function ShowRow({ title, shows, onSelect, onPreview }) {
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
          />
        ))}
      </div>
    </section>
  );
}

export default ShowRow;

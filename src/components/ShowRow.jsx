import ShowCard from "./ShowCard";

function ShowRow({ title, shows, onSelect }) {
  return (
    <div style={{ padding: "16px" }}>
      <h2 style={{ color: "#fff" }}>{title}</h2>
      <div className="show-row">
        {shows.map((show) => (
          <ShowCard key={show.id} show={show} onSelect={onSelect} />
        ))}
      </div>
    </div>
  );
}

export default ShowRow;
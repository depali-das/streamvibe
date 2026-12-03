import { useWatchlist } from "../context/WatchlistContext";

export default function StarRating({ showId }) {
  const { ratings, setRating } = useWatchlist();
  const current = ratings[showId] || 0;

  return (
    <div className="star-rating" role="group" aria-label="Your rating">
      {[1, 2, 3, 4, 5].map((num) => (
        <button
          key={num}
          type="button"
          onClick={() => setRating(showId, num)}
          className={num <= current ? "star-rating-button selected" : "star-rating-button"}
          aria-label={`Rate ${num} out of 5`}
          aria-pressed={num === current}
        >
          {num <= current ? "★" : "☆"}
        </button>
      ))}
    </div>
  );
}
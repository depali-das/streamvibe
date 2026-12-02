import { Link } from "react-router-dom";

function Navbar({ watchlistCount }) {
  return (
    <nav className="navbar">
      <Link className="navbar-logo" to="/">StreamVibe</Link>
      <div className="navbar-links">
        <Link to="/">Home</Link>
        <Link to="/#watchlist" aria-label={`Watchlist, ${watchlistCount} shows`}>
        Watchlist: {watchlistCount}
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
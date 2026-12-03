import { Link, NavLink } from "react-router-dom";

function Navbar({ watchlistCount }) {
  const linkStyle = ({ isActive }) => ({
    color: isActive ? "#e50914" : "#fff",
    textDecoration: "none",
    fontWeight: isActive ? "bold" : "normal",
  });

  return (
    <nav className="navbar">
      <Link className="navbar-logo" to="/">StreamVibe</Link>
      <div className="navbar-links">
        <NavLink to="/" end style={linkStyle}>Home</NavLink>
        <NavLink to="/watchlist" style={linkStyle}>Watchlist</NavLink>
        <Link className="navbar-count" to="/watchlist">
          Watchlist: {watchlistCount}
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;

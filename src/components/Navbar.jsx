import { Link, NavLink } from "react-router-dom";
import { useWatchlist } from "../context/WatchlistContext";

function Navbar({ watchlistCount }) {
  const { watchlist } = useWatchlist();
  const count = watchlistCount ?? watchlist.length;

  const linkStyle = ({ isActive }) => ({
    color: isActive ? "#e50914" : "#fff",
    textDecoration: "none",
    fontWeight: isActive ? "bold" : "normal",
  });

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "10px",
        padding: "12px 16px",
        background: "#000",
        color: "#fff",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <Link to="/" style={{ textDecoration: "none" }}>
        <h1 style={{ color: "#e50914", margin: 0, cursor: "pointer" }}>StreamVibe</h1>
      </Link>

      <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
        <NavLink to="/" style={linkStyle}>
          Home
        </NavLink>
        <NavLink to="/watchlist" style={linkStyle}>
          Watchlist
        </NavLink>

        <Link to="/watchlist" style={{ textDecoration: "none" }}>
          <span
            style={{
              background: "#e50914",
              padding: "4px 12px",
              borderRadius: "20px",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            Watchlist: {count}
          </span>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
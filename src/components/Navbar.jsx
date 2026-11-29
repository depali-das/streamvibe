function Navbar({ watchlistCount }) {
  return (
    <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 16px", background: "#000", color: "#fff" }}>
      <h1 style={{ color: "#e50914" }}>StreamVibe</h1>
      <span style={{ background: "#e50914", padding: "4px 12px", borderRadius: "20px" }}>
        Watchlist: {watchlistCount}
      </span>
    </nav>
  );
}

export default Navbar;
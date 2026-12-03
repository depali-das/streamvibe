import { createContext, useContext, useEffect, useState } from "react";

const WatchlistContext = createContext();

export function WatchlistProvider({ children }) {
  const [watchlist, setWatchlist] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("watchlist")) || [];
    } catch {
      return [];
    }
  });

  const [ratings, setRatings] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("ratings")) || {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem("watchlist", JSON.stringify(watchlist));
  }, [watchlist]);

  useEffect(() => {
    localStorage.setItem("ratings", JSON.stringify(ratings));
  }, [ratings]);

  const addToWatchlist = (show) => {
    setWatchlist((prev) => {
      if (prev.find((s) => s.id === show.id)) return prev;
      return [...prev, show];
    });
  };

  const removeFromWatchlist = (id) => {
    setWatchlist((prev) => prev.filter((s) => s.id !== id));
  };

  const isInWatchlist = (id) => watchlist.some((s) => s.id === id);

  const setRating = (id, rating) => {
    setRatings((prev) => ({ ...prev, [id]: rating }));
  };

  return (
    <WatchlistContext.Provider
      value={{ watchlist, addToWatchlist, removeFromWatchlist, isInWatchlist, ratings, setRating }}
    >
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist() {
  return useContext(WatchlistContext);
}
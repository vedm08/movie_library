import React from "react";
import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const location = useLocation();

  return (
    <header className="flex items-center justify-between px-6 py-4 bg-black shadow-md">
      
      <Link
        to="/"
        className="text-3xl sm:text-4xl font-bold text-white px-4 py-2 transition"
      >
        🎬 Movie Library
      </Link>

      
      <nav className="flex gap-4 sm:gap-6">
        
        <Link
          to="/watchlist"
          className={`font-semibold text-lg sm:text-xl text-white px-3 py-1 transition ${
            location.pathname === "/watchlist" ? "border-red-500" : "hover:border-red-500"
          }`}
        >
          Watchlist
        </Link>
      </nav>
    </header>
  );
}

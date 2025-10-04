import React from "react";
import { Movie, useWatchlist } from "../context/WatchlistProvider";

const IMG_BASE = "https://image.tmdb.org/t/p/w500";

export default function MovieCard({ movie }: { movie: Movie }) {
  const { state, dispatch } = useWatchlist();
  const isSaved = state.items.some((m) => m.id === movie.id);

  function add() {
    dispatch({ type: "ADD", movie });
  }

  function remove() {
    dispatch({ type: "REMOVE", id: movie.id });
  }

  return (
    <div className="group relative bg-netflixGray rounded-lg overflow-hidden shadow-lg transform transition duration-300 hover:scale-105 hover:z-10 origin-top w-full">
      
      <div className="relative">
        {movie.poster_path ? (
          <img
            src={`${IMG_BASE}${movie.poster_path}`}
            alt={movie.title}
            className="w-full h-36 sm:h-40 md:h-44 lg:h-48 object-cover"
          />
        ) : (
          <div className="w-full h-36 sm:h-40 md:h-44 lg:h-48 bg-gray-800 flex items-center justify-center">
            <span className="text-gray-500 text-xs sm:text-sm">No Image</span>
          </div>
        )}

        
        <button
          onClick={isSaved ? remove : add}
          className={`absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-32 py-1 text-sm font-semibold text-white rounded bg-netflixRed opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${
            isSaved ? "bg-red-600 hover:bg-red-700" : ""
          }`}
        >
          {isSaved ? "Remove" : "Add to Watchlist"}
        </button>
      </div>

    
      <div className="p-2 sm:p-2">
        <h3 className="text-white font-semibold text-xs sm:text-sm truncate">{movie.title}</h3>
        <p className="text-gray-400 text-xs sm:text-xs">
          {movie.release_date?.slice(0, 4) || "Unknown"}
        </p>
      </div>
    </div>
  );
}

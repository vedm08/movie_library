import React from "react";
import { useWatchlist } from "../context/WatchlistProvider";
import MovieRow from "../components/MovieRow";

export default function WatchlistPage() {
  const { state } = useWatchlist();

  // Split watchlist into chunks of 8 movies per row
  const chunkArray = (arr: any[], size: number) => {
    const chunks: any[][] = [];
    for (let i = 0; i < arr.length; i += size) chunks.push(arr.slice(i, i + size));
    return chunks;
  };

  const movieChunks = chunkArray(state.items, 8);

  if (state.items.length === 0) {
    return (
      <p className="text-gray-300 text-center mt-10">
        Your watchlist is empty.
      </p>
    );
  }

  return (
    <div className="w-full">
      <h1 className="text-2xl sm:text-3xl text-white font-bold mb-4">
        Your Watchlist
      </h1>

      {movieChunks.map((chunk, idx) => (
        <MovieRow key={idx} movies={chunk} />
      ))}
    </div>
  );
}

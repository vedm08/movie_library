import React from "react";
import MovieList from "../components/MovieList";

export default function Home() {
  return (
    <div className="min-h-screen">
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 border-b border-gray-700 pb-2">
        Discover Movies
      </h2>
      <MovieList />
    </div>
  );
}

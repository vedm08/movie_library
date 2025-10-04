import React, { useEffect, useState } from "react";
import MovieRow from "./MovieRow";
import SearchBar from "./SearchBar";
import { Movie } from "../context/WatchlistProvider";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;
const BASE = "https://api.themoviedb.org/3";

export default function MovieList() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPopular = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${BASE}/movie/popular?api_key=${API_KEY}&language=en-US&page=1`);
      const data = await res.json();
      setMovies(data.results || []);
    } catch {
      setError("Failed to load movies.");
    } finally {
      setLoading(false);
    }
  };

  const search = async (query: string) => {
    if (!query) return fetchPopular();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `${BASE}/search/movie?api_key=${API_KEY}&language=en-US&query=${encodeURIComponent(query)}&page=1&include_adult=false`
      );
      const data = await res.json();
      setMovies(data.results || []);
    } catch {
      setError("Search failed.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPopular();
  }, []);

  const chunkArray = (arr: Movie[], size: number) => {
    const chunks: Movie[][] = [];
    for (let i = 0; i < arr.length; i += size) chunks.push(arr.slice(i, i + size));
    return chunks;
  };

  const movieChunks = chunkArray(movies, 8);

  return (
    <div className="w-full">
      <SearchBar onSearch={search} />

      {loading && <p className="text-gray-300 text-center my-4">Loading...</p>}
      {error && <p className="text-red-600 text-center my-4">{error}</p>}

      {movieChunks.map((chunk, idx) => (
        <MovieRow key={idx} movies={chunk} title={`Popular Movies ${idx + 1}`} />
      ))}
    </div>
  );
}

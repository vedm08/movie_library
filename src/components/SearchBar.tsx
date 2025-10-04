import React, { useState } from "react";

export default function SearchBar({ onSearch }: { onSearch: (q: string) => void }) {
  const [q, setQ] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    onSearch(q.trim());
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-3 mb-6"
    >
      <input
        aria-label="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search movies..."
        className="flex-1 px-4 py-2 rounded-full bg-gray-800 text-white placeholder-gray-400 border border-gray-700 focus:border-netflixRed focus:ring-2 focus:ring-netflixRed focus:outline-none transition"
      />

      <button
        type="submit"
        className="px-5 py-2 rounded-full bg-netflixRed text-white hover:bg-red-700 transition"
      >
        Search
      </button>

      <button
        type="button"
        onClick={() => {
          setQ("");
          onSearch("");
        }}
        className="px-5 py-2 rounded-full bg-gray-700 text-white hover:bg-gray-600 transition"
      >
        Reset
      </button>
    </form>
  );
}

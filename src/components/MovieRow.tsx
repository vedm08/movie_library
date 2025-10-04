import React, { useRef, useEffect, useState } from "react";
import MovieCard from "./MovieCard";
import { Movie } from "../context/WatchlistProvider";

interface MovieRowProps {
  movies: Movie[];
  title?: string;
}

export default function MovieRow({ movies, title }: MovieRowProps) {
  const rowRef = useRef<HTMLDivElement | null>(null);
  const intervalRef = useRef<number | null>(null);
  const [scrollDirection, setScrollDirection] = useState<"right" | "left">("right");

  
  useEffect(() => {
    startScroll();
    return stopScroll; 
  }, [scrollDirection]);

  const startScroll = () => {
    stopScroll(); 
    if (!rowRef.current) return;

    intervalRef.current = window.setInterval(() => {
      if (!rowRef.current) return;

      const maxScrollLeft = rowRef.current.scrollWidth - rowRef.current.clientWidth;

      if (scrollDirection === "right") {
        rowRef.current.scrollLeft += 1; 
        if (rowRef.current.scrollLeft >= maxScrollLeft) setScrollDirection("left");
      } else {
        rowRef.current.scrollLeft -= 1;
        if (rowRef.current.scrollLeft <= 0) setScrollDirection("right");
      }
    }, 10); 
  };

  const stopScroll = () => {
    if (intervalRef.current !== null) {
      clearInterval(intervalRef.current);
    }
  };

  const handleMouseEnter = () => stopScroll(); 
  const handleMouseLeave = () => startScroll(); 

  return (
    <div className="mb-3">
      {title && <h2 className="text-white font-semibold text-lg mb-1">{title}</h2>}

      <div
        ref={rowRef}
        className="overflow-x-auto whitespace-nowrap scrollbar-hide scroll-smooth py-2"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <div className="flex space-x-3 sm:space-x-4 overflow-visible">
          {movies.map((movie) => (
            <div
              key={movie.id}
              className="inline-block w-32 sm:w-36 md:w-40 lg:w-44 flex-shrink-0"
            >
              <MovieCard movie={movie} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

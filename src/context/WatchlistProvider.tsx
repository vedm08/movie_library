import React, { createContext, useContext, useReducer, ReactNode, useEffect } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

export interface Movie {
  id: number;
  title: string;
  poster_path?: string | null;
  release_date?: string;
  overview?: string;
}

type State = { items: Movie[] };
type Action =
  | { type: "ADD"; movie: Movie }
  | { type: "REMOVE"; id: number }
  | { type: "SET"; items: Movie[] };

const WatchlistContext = createContext<{
  state: State;
  dispatch: React.Dispatch<Action>;
} | undefined>(undefined);

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "ADD":
      if (state.items.some(m => m.id === action.movie.id)) return state;
      return { items: [...state.items, action.movie] };
    case "REMOVE":
      return { items: state.items.filter(m => m.id !== action.id) };
    case "SET":
      return { items: action.items };
    default:
      return state;
  }
}

export function WatchlistProvider({ children }: { children: ReactNode }) {
  const [persisted, setPersisted] = useLocalStorage<Movie[]>("watchlist_v1", []);
  const [state, dispatch] = useReducer(reducer, { items: persisted || [] });

  
  useEffect(() => {
    setPersisted(state.items);
  }, [state.items, setPersisted]);

  return (
    <WatchlistContext.Provider value={{ state, dispatch }}>
      {children}
    </WatchlistContext.Provider>
  );
}

export function useWatchlist() {
  const ctx = useContext(WatchlistContext);
  if (!ctx) throw new Error("useWatchlist must be used inside WatchlistProvider");
  return ctx;
}

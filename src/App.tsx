import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { WatchlistProvider } from "./context/WatchlistProvider";
import Home from "./pages/Home";
import WatchlistPage from "./pages/WatchlistPage";
import Header from "./components/Header";

export default function App() {
  return (
    <WatchlistProvider>
      <Router>
        <div className="bg-netflixDark min-h-screen">
          <Header />
          <main className="max-w-6xl mx-auto px-4 py-6">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/watchlist" element={<WatchlistPage />} />
            </Routes>
          </main>
        </div>
      </Router>
    </WatchlistProvider>
  );
}

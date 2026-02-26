"use client";

import { useState } from "react";
import SearchBar from "@/components/SearchBar";
import SongCard from "@/components/SongCard";
import { Song } from "@/types";

export default function Home() {
  const [songs, setSongs] = useState<Song[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState("");

  const handleSearch = async (query: string) => {
    setLoading(true);
    setError("");
    setSearched(true);

    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(query)}`);
      if (!res.ok) throw new Error("Search failed");
      const data = await res.json();
      setSongs(data.songs || []);
    } catch {
      setError("Something went wrong. Please try again.");
      setSongs([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8">
      {/* Hero */}
      <div className="text-center pt-8 pb-4">
        <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900">
          What song is stuck
          <br />
          <span className="bg-gradient-to-r from-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
            in your head?
          </span>
        </h1>
        <p className="mt-3 text-gray-400 text-lg">
          Search for any song. Read lyrics. Share what it means to you.
        </p>
      </div>

      {/* Search */}
      <div className="max-w-2xl mx-auto">
        <SearchBar onSearch={handleSearch} isLoading={loading} />
      </div>

      {/* Results */}
      {error && (
        <div className="text-center">
          <p className="text-red-400 text-sm">{error}</p>
        </div>
      )}

      {loading && (
        <div className="max-w-2xl mx-auto space-y-3 animate-pulse">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center gap-4 p-3">
              <div className="w-16 h-16 bg-gray-100 rounded-lg" />
              <div className="flex-1 space-y-2">
                <div className="h-4 bg-gray-100 rounded w-1/2" />
                <div className="h-3 bg-gray-100 rounded w-1/3" />
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && searched && songs.length === 0 && !error && (
        <div className="text-center py-8">
          <p className="text-gray-400">No songs found. Try a different search.</p>
        </div>
      )}

      {!loading && songs.length > 0 && (
        <div className="max-w-2xl mx-auto">
          <p className="text-xs text-gray-400 mb-2 px-3">
            {songs.length} result{songs.length !== 1 ? "s" : ""}
          </p>
          <div className="divide-y divide-gray-100">
            {songs.map((song) => (
              <SongCard key={song.id} song={song} />
            ))}
          </div>
        </div>
      )}

      {/* Empty state */}
      {!searched && (
        <div className="text-center pt-4 space-y-6">
          <div className="flex justify-center gap-4 text-gray-300">
            <div className="text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-violet-50 flex items-center justify-center mb-2">
                <svg
                  className="w-5 h-5 text-violet-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
              </div>
              <p className="text-xs">Search</p>
            </div>
            <div className="flex items-center text-gray-200">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-fuchsia-50 flex items-center justify-center mb-2">
                <svg
                  className="w-5 h-5 text-fuchsia-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z"
                  />
                </svg>
              </div>
              <p className="text-xs">Discover</p>
            </div>
            <div className="flex items-center text-gray-200">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-amber-50 flex items-center justify-center mb-2">
                <svg
                  className="w-5 h-5 text-amber-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </div>
              <p className="text-xs">Discuss</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

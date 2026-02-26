"use client";

import { useEffect, useState } from "react";

interface LyricsPanelProps {
  artist: string;
  title: string;
}

export default function LyricsPanel({ artist, title }: LyricsPanelProps) {
  const [lyrics, setLyrics] = useState<string | null>(null);
  const [source, setSource] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(false);
    setLyrics(null);

    fetch(
      `/api/lyrics?artist=${encodeURIComponent(artist)}&title=${encodeURIComponent(title)}`
    )
      .then((res) => {
        if (!res.ok) throw new Error("Not found");
        return res.json();
      })
      .then((data) => {
        if (!cancelled) {
          setLyrics(data.lyrics);
          setSource(data.source);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError(true);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [artist, title]);

  if (loading) {
    return (
      <div className="space-y-3 animate-pulse">
        <div className="h-4 bg-gray-100 rounded w-1/4" />
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="h-3 bg-gray-100 rounded"
            style={{ width: `${50 + Math.random() * 40}%` }}
          />
        ))}
      </div>
    );
  }

  if (error || !lyrics) {
    return (
      <div className="text-center py-8">
        <p className="text-gray-400 text-sm">
          Lyrics not available for this track.
        </p>
      </div>
    );
  }

  const lines = lyrics.split("\n");
  const shouldTruncate = lines.length > 20 && !expanded;
  const displayLines = shouldTruncate ? lines.slice(0, 20) : lines;

  return (
    <div>
      <div className="font-mono text-sm leading-relaxed text-gray-700 whitespace-pre-wrap">
        {displayLines.join("\n")}
        {shouldTruncate && (
          <span className="text-gray-300">...</span>
        )}
      </div>

      {lines.length > 20 && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="mt-4 text-sm text-violet-500 hover:text-violet-700 font-medium transition-colors"
        >
          {expanded ? "Show less" : `Show all ${lines.length} lines`}
        </button>
      )}

      <p className="mt-4 text-xs text-gray-300">
        Lyrics via {source}
      </p>
    </div>
  );
}

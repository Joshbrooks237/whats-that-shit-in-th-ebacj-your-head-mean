"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Song } from "@/types";
import PlayerEmbed from "@/components/PlayerEmbed";
import LyricsPanel from "@/components/LyricsPanel";
import CommentSection from "@/components/CommentSection";

export default function SongPage() {
  const params = useParams();
  const id = params.id as string;

  const [song, setSong] = useState<Song | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"lyrics" | "discussion">(
    "discussion"
  );

  useEffect(() => {
    let cancelled = false;

    async function loadSong() {
      try {
        const res = await fetch(
          `https://api.deezer.com/track/${id}`
        );
        if (!res.ok) throw new Error("Not found");
        const track = await res.json();
        if (track.error) throw new Error("Not found");

        if (!cancelled) {
          setSong({
            id: String(track.id),
            title: track.title,
            artist: track.artist?.name || "Unknown",
            album: track.album?.title || "Unknown",
            albumArt:
              track.album?.cover_xl || track.album?.cover_big || "",
            preview: track.preview || "",
            deezerLink: track.link || "",
          });
        }
      } catch {
        if (!cancelled) setSong(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    loadSong();
    return () => {
      cancelled = true;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="animate-pulse space-y-6 pt-4">
        <div className="flex items-center gap-2">
          <div className="h-4 w-16 bg-gray-100 rounded" />
        </div>
        <div className="flex gap-6">
          <div className="w-48 h-48 bg-gray-100 rounded-2xl flex-shrink-0" />
          <div className="flex-1 space-y-3 pt-2">
            <div className="h-8 bg-gray-100 rounded w-2/3" />
            <div className="h-5 bg-gray-100 rounded w-1/3" />
            <div className="h-4 bg-gray-100 rounded w-1/4" />
          </div>
        </div>
      </div>
    );
  }

  if (!song) {
    return (
      <div className="text-center py-20">
        <p className="text-gray-400 text-lg">Song not found</p>
        <Link
          href="/"
          className="mt-4 inline-block text-violet-500 hover:underline text-sm"
        >
          Back to search
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-12">
      {/* Back link */}
      <Link
        href="/"
        className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-violet-500 transition-colors"
      >
        <svg
          className="w-4 h-4"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 19l-7-7 7-7"
          />
        </svg>
        Back to search
      </Link>

      {/* Song header */}
      <div className="flex flex-col sm:flex-row gap-6">
        <div className="relative w-full sm:w-48 aspect-square sm:aspect-auto sm:h-48 rounded-2xl overflow-hidden shadow-lg flex-shrink-0">
          {song.albumArt ? (
            <Image
              src={song.albumArt}
              alt={`${song.album} cover`}
              fill
              sizes="(max-width: 640px) 100vw, 192px"
              className="object-cover"
              priority
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-violet-200 to-fuchsia-200 flex items-center justify-center">
              <svg
                className="w-16 h-16 text-violet-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z"
                />
              </svg>
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">
            {song.title}
          </h1>
          <p className="text-lg text-gray-500 mt-1">{song.artist}</p>
          <p className="text-sm text-gray-400 mt-0.5">{song.album}</p>

          <div className="mt-4">
            <PlayerEmbed song={song} />
          </div>
        </div>
      </div>

      {/* Tab navigation */}
      <div className="border-b border-gray-100">
        <div className="flex gap-6">
          <button
            onClick={() => setActiveTab("discussion")}
            className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "discussion"
                ? "border-violet-500 text-violet-600"
                : "border-transparent text-gray-400 hover:text-gray-600"
            }`}
          >
            Discussion
          </button>
          <button
            onClick={() => setActiveTab("lyrics")}
            className={`pb-3 text-sm font-medium border-b-2 transition-colors ${
              activeTab === "lyrics"
                ? "border-violet-500 text-violet-600"
                : "border-transparent text-gray-400 hover:text-gray-600"
            }`}
          >
            Lyrics
          </button>
        </div>
      </div>

      {/* Tab content */}
      {activeTab === "lyrics" ? (
        <LyricsPanel artist={song.artist} title={song.title} />
      ) : (
        <CommentSection songId={song.id} />
      )}
    </div>
  );
}

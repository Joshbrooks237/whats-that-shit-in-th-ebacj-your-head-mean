"use client";

import Link from "next/link";
import Image from "next/image";
import { Song } from "@/types";

interface SongCardProps {
  song: Song;
}

export default function SongCard({ song }: SongCardProps) {
  return (
    <Link
      href={`/song/${song.id}`}
      className="group flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors"
    >
      <div className="relative w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 shadow-sm">
        {song.albumArt ? (
          <Image
            src={song.albumArt}
            alt={`${song.album} cover`}
            fill
            sizes="64px"
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-violet-100 to-fuchsia-100 flex items-center justify-center">
            <svg
              className="w-6 h-6 text-violet-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2z"
              />
            </svg>
          </div>
        )}
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="font-semibold text-gray-900 truncate group-hover:text-violet-600 transition-colors">
          {song.title}
        </h3>
        <p className="text-sm text-gray-500 truncate">{song.artist}</p>
        <p className="text-xs text-gray-400 truncate">{song.album}</p>
      </div>
      <svg
        className="w-5 h-5 text-gray-300 group-hover:text-violet-400 transition-colors flex-shrink-0"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M9 5l7 7-7 7"
        />
      </svg>
    </Link>
  );
}

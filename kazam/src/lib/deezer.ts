import { Song } from "@/types";

const DEEZER_API = "https://api.deezer.com";

interface DeezerTrack {
  id: number;
  title: string;
  artist: { name: string };
  album: { title: string; cover_xl: string; cover_big: string };
  preview: string;
  link: string;
}

export async function searchSongs(query: string): Promise<Song[]> {
  const res = await fetch(
    `${DEEZER_API}/search?q=${encodeURIComponent(query)}&limit=12`
  );

  if (!res.ok) {
    throw new Error(`Deezer search failed: ${res.status}`);
  }

  const data = await res.json();

  return (data.data || []).map((track: DeezerTrack) => ({
    id: String(track.id),
    title: track.title,
    artist: track.artist.name,
    album: track.album.title,
    albumArt: track.album.cover_xl || track.album.cover_big,
    preview: track.preview,
    deezerLink: track.link,
  }));
}

export async function getSongById(id: string): Promise<Song | null> {
  const res = await fetch(`${DEEZER_API}/track/${id}`);

  if (!res.ok) return null;

  const track = await res.json();
  if (track.error) return null;

  return {
    id: String(track.id),
    title: track.title,
    artist: track.artist?.name || "Unknown",
    album: track.album?.title || "Unknown",
    albumArt: track.album?.cover_xl || track.album?.cover_big || "",
    preview: track.preview || "",
    deezerLink: track.link || "",
  };
}

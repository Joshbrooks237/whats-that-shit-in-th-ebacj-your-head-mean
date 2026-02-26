import { LyricsResult } from "@/types";

export async function fetchLyrics(
  artist: string,
  title: string
): Promise<LyricsResult | null> {
  // Primary: lyrics.ovh (free, no API key)
  try {
    const res = await fetch(
      `https://api.lyrics.ovh/v1/${encodeURIComponent(artist)}/${encodeURIComponent(title)}`,
      { signal: AbortSignal.timeout(8000) }
    );

    if (res.ok) {
      const data = await res.json();
      if (data.lyrics && data.lyrics.trim().length > 0) {
        return {
          lyrics: data.lyrics.trim(),
          source: "lyrics.ovh",
        };
      }
    }
  } catch {
    // Fall through to fallback
  }

  // Fallback: lrclib.net (free, no API key)
  try {
    const res = await fetch(
      `https://lrclib.net/api/get?artist_name=${encodeURIComponent(artist)}&track_name=${encodeURIComponent(title)}`,
      { signal: AbortSignal.timeout(8000) }
    );

    if (res.ok) {
      const data = await res.json();
      const text = data.plainLyrics || data.syncedLyrics;
      if (text && text.trim().length > 0) {
        let plain = text.trim();
        // Strip LRC timestamps if present
        plain = plain.replace(/^\[\d{2}:\d{2}\.\d{2,3}\]\s?/gm, "");
        return {
          lyrics: plain,
          source: "lrclib.net",
        };
      }
    }
  } catch {
    // No lyrics found
  }

  return null;
}

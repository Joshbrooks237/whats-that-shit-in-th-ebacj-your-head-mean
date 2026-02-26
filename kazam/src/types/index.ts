export interface Song {
  id: string;
  title: string;
  artist: string;
  album: string;
  albumArt: string;
  preview: string; // 30s preview URL
  deezerLink: string;
}

export interface Comment {
  id: string;
  songId: string;
  author: string;
  text: string;
  tag?: "memory" | "interpretation" | "overheard" | "analysis" | "general";
  location?: string; // "Overheard at..." location
  createdAt: string;
  updatedAt: string;
}

export interface LyricsResult {
  lyrics: string;
  source: string;
}

export interface SearchResult {
  songs: Song[];
  query: string;
}

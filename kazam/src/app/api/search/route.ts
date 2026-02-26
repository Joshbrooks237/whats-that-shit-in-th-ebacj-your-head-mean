import { NextRequest, NextResponse } from "next/server";
import { searchSongs } from "@/lib/deezer";

export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get("q");

  if (!q || q.trim().length === 0) {
    return NextResponse.json({ songs: [], query: "" });
  }

  try {
    const songs = await searchSongs(q.trim());
    return NextResponse.json({ songs, query: q.trim() });
  } catch (err) {
    console.error("Search error:", err);
    return NextResponse.json(
      { error: "Search failed. Please try again." },
      { status: 500 }
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import { fetchLyrics } from "@/lib/lyrics";

export async function GET(req: NextRequest) {
  const artist = req.nextUrl.searchParams.get("artist");
  const title = req.nextUrl.searchParams.get("title");

  if (!artist || !title) {
    return NextResponse.json(
      { error: "artist and title are required" },
      { status: 400 }
    );
  }

  try {
    const result = await fetchLyrics(artist, title);
    if (!result) {
      return NextResponse.json(
        { error: "Lyrics not found" },
        { status: 404 }
      );
    }
    return NextResponse.json(result);
  } catch (err) {
    console.error("Lyrics error:", err);
    return NextResponse.json(
      { error: "Failed to fetch lyrics" },
      { status: 500 }
    );
  }
}

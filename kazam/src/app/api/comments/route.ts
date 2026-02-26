import { NextRequest, NextResponse } from "next/server";
import {
  getComments,
  createComment,
  updateComment,
  deleteComment,
} from "@/lib/comments";

export async function GET(req: NextRequest) {
  const songId = req.nextUrl.searchParams.get("songId");
  if (!songId) {
    return NextResponse.json(
      { error: "songId is required" },
      { status: 400 }
    );
  }
  const comments = await getComments(songId);
  return NextResponse.json(comments);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { songId, author, text, tag, location } = body;

    if (!songId || !text?.trim()) {
      return NextResponse.json(
        { error: "songId and text are required" },
        { status: 400 }
      );
    }

    const comment = await createComment({
      songId,
      author: author?.trim() || "Anonymous",
      text: text.trim(),
      tag: tag || "general",
      location: location?.trim() || undefined,
    });

    return NextResponse.json(comment, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to create comment" },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, text } = body;

    if (!id || !text?.trim()) {
      return NextResponse.json(
        { error: "id and text are required" },
        { status: 400 }
      );
    }

    const comment = await updateComment(id, text.trim());
    if (!comment) {
      return NextResponse.json(
        { error: "Comment not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(comment);
  } catch {
    return NextResponse.json(
      { error: "Failed to update comment" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "id is required" }, { status: 400 });
  }

  const success = await deleteComment(id);
  if (!success) {
    return NextResponse.json(
      { error: "Comment not found" },
      { status: 404 }
    );
  }

  return NextResponse.json({ success: true });
}

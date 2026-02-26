"use client";

import { useState, useEffect, useCallback } from "react";
import { Comment } from "@/types";

const TAGS = [
  { value: "general", label: "General" },
  { value: "memory", label: "Memory" },
  { value: "interpretation", label: "Interpretation" },
  { value: "overheard", label: "Overheard at..." },
  { value: "analysis", label: "Analysis" },
] as const;

const TAG_COLORS: Record<string, string> = {
  general: "bg-gray-100 text-gray-600",
  memory: "bg-amber-50 text-amber-700",
  interpretation: "bg-blue-50 text-blue-700",
  overheard: "bg-green-50 text-green-700",
  analysis: "bg-purple-50 text-purple-700",
};

interface CommentSectionProps {
  songId: string;
}

export default function CommentSection({ songId }: CommentSectionProps) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  const [author, setAuthor] = useState("");
  const [text, setText] = useState("");
  const [tag, setTag] = useState<string>("general");
  const [location, setLocation] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editText, setEditText] = useState("");

  const fetchComments = useCallback(async () => {
    try {
      const res = await fetch(`/api/comments?songId=${songId}`);
      if (res.ok) {
        const data = await res.json();
        setComments(data);
      }
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  }, [songId]);

  useEffect(() => {
    fetchComments();
  }, [fetchComments]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    setSubmitting(true);
    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          songId,
          author: author.trim() || "Anonymous",
          text: text.trim(),
          tag,
          location: tag === "overheard" ? location.trim() : undefined,
        }),
      });

      if (res.ok) {
        setText("");
        setLocation("");
        await fetchComments();
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleUpdate = async (id: string) => {
    if (!editText.trim()) return;
    const res = await fetch("/api/comments", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, text: editText.trim() }),
    });
    if (res.ok) {
      setEditingId(null);
      setEditText("");
      await fetchComments();
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this comment?")) return;
    const res = await fetch(`/api/comments?id=${id}`, { method: "DELETE" });
    if (res.ok) {
      await fetchComments();
    }
  };

  const timeAgo = (dateStr: string) => {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return "just now";
    if (mins < 60) return `${mins}m ago`;
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return `${hrs}h ago`;
    const days = Math.floor(hrs / 24);
    if (days < 30) return `${days}d ago`;
    return new Date(dateStr).toLocaleDateString();
  };

  return (
    <div>
      {/* Comment form */}
      <form onSubmit={handleSubmit} className="space-y-3 mb-8">
        <div className="flex gap-2">
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            placeholder="Your name (optional)"
            className="w-40 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
          />
          <div className="flex gap-1 flex-wrap flex-1">
            {TAGS.map((t) => (
              <button
                key={t.value}
                type="button"
                onClick={() => setTag(t.value)}
                className={`px-2.5 py-1.5 text-xs rounded-lg font-medium transition-all ${
                  tag === t.value
                    ? TAG_COLORS[t.value] + " ring-2 ring-offset-1 ring-violet-300"
                    : "bg-gray-50 text-gray-400 hover:bg-gray-100"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {tag === "overheard" && (
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Where did you hear it? (e.g., coffee shop on 5th Ave)"
            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100"
          />
        )}

        <div className="flex gap-2">
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Share your thoughts, memories, or interpretation..."
            rows={3}
            className="flex-1 px-4 py-3 text-sm border border-gray-200 rounded-xl focus:outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100 resize-none"
          />
          <button
            type="submit"
            disabled={submitting || !text.trim()}
            className="self-end px-5 py-3 bg-violet-600 text-white text-sm font-medium rounded-xl hover:bg-violet-700 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
          >
            {submitting ? "..." : "Post"}
          </button>
        </div>
      </form>

      {/* Comments list */}
      {loading ? (
        <div className="space-y-4 animate-pulse">
          {[1, 2, 3].map((i) => (
            <div key={i} className="space-y-2">
              <div className="h-3 bg-gray-100 rounded w-1/4" />
              <div className="h-4 bg-gray-100 rounded w-3/4" />
            </div>
          ))}
        </div>
      ) : comments.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-300 text-lg font-medium">No comments yet</p>
          <p className="text-gray-300 text-sm mt-1">
            Be the first to share your thoughts
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {comments.map((comment) => (
            <div
              key={comment.id}
              className="group p-4 rounded-xl bg-gray-50/50 hover:bg-gray-50 transition-colors"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-medium text-sm text-gray-800">
                    {comment.author}
                  </span>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-md ${TAG_COLORS[comment.tag || "general"]}`}
                  >
                    {comment.tag || "general"}
                  </span>
                  {comment.location && (
                    <span className="text-xs text-green-600">
                      @ {comment.location}
                    </span>
                  )}
                  <span className="text-xs text-gray-300">
                    {timeAgo(comment.createdAt)}
                    {comment.updatedAt !== comment.createdAt && " (edited)"}
                  </span>
                </div>
                <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => {
                      setEditingId(comment.id);
                      setEditText(comment.text);
                    }}
                    className="p-1 text-gray-400 hover:text-violet-500"
                    title="Edit"
                  >
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                      />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleDelete(comment.id)}
                    className="p-1 text-gray-400 hover:text-red-500"
                    title="Delete"
                  >
                    <svg
                      className="w-3.5 h-3.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              {editingId === comment.id ? (
                <div className="mt-2 flex gap-2">
                  <textarea
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    rows={2}
                    className="flex-1 px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:border-violet-400"
                  />
                  <div className="flex flex-col gap-1">
                    <button
                      onClick={() => handleUpdate(comment.id)}
                      className="px-3 py-1 text-xs bg-violet-600 text-white rounded-lg"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="px-3 py-1 text-xs bg-gray-200 text-gray-600 rounded-lg"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <p className="mt-2 text-sm text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {comment.text}
                </p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

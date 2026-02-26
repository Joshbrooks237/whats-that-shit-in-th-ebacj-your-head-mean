import { promises as fs } from "fs";
import path from "path";
import { Comment } from "@/types";

const DATA_DIR = path.join(process.cwd(), "data");
const COMMENTS_FILE = path.join(DATA_DIR, "comments.json");

async function ensureFile() {
  try {
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.access(COMMENTS_FILE);
  } catch {
    await fs.writeFile(COMMENTS_FILE, "[]", "utf-8");
  }
}

async function readAll(): Promise<Comment[]> {
  await ensureFile();
  const raw = await fs.readFile(COMMENTS_FILE, "utf-8");
  try {
    return JSON.parse(raw);
  } catch {
    return [];
  }
}

async function writeAll(comments: Comment[]) {
  await ensureFile();
  await fs.writeFile(COMMENTS_FILE, JSON.stringify(comments, null, 2), "utf-8");
}

export async function getComments(songId: string): Promise<Comment[]> {
  const all = await readAll();
  return all
    .filter((c) => c.songId === songId)
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    );
}

export async function createComment(
  data: Omit<Comment, "id" | "createdAt" | "updatedAt">
): Promise<Comment> {
  const all = await readAll();
  const now = new Date().toISOString();
  const comment: Comment = {
    ...data,
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    createdAt: now,
    updatedAt: now,
  };
  all.push(comment);
  await writeAll(all);
  return comment;
}

export async function updateComment(
  id: string,
  text: string
): Promise<Comment | null> {
  const all = await readAll();
  const idx = all.findIndex((c) => c.id === id);
  if (idx === -1) return null;

  all[idx].text = text;
  all[idx].updatedAt = new Date().toISOString();
  await writeAll(all);
  return all[idx];
}

export async function deleteComment(id: string): Promise<boolean> {
  const all = await readAll();
  const filtered = all.filter((c) => c.id !== id);
  if (filtered.length === all.length) return false;

  await writeAll(filtered);
  return true;
}

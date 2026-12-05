export type Post = {
  id: string;
  username: string;
  text: string;
  anime: string;
  media: string;
  mediaType: "image" | "video" | "";
  likes: number;
  createdAt: number;
};

export type NewPost = Pick<Post, "username" | "text" | "anime" | "media" | "mediaType">;
const STORAGE_KEY = "anime-posts";

function isPost(value: unknown): value is Post {
  if (!value || typeof value !== "object") return false;
  const p = value as Record<string, unknown>;
  return typeof p['id'] === "string" && typeof p['username'] === "string" &&
    typeof p['text'] === "string" && typeof p['anime'] === "string" &&
    typeof p['media'] === "string" &&
    (p['mediaType'] === "" && p['media'] === "" ||
      p['mediaType'] === "image" && p['media'].startsWith("data:image/") ||
      p['mediaType'] === "video" && p['media'].startsWith("data:video/")) &&
    typeof p['likes'] === "number" && Number.isInteger(p['likes']) && p['likes'] >= 0 &&
    typeof p['createdAt'] === "number" && Number.isFinite(p['createdAt']);
}

// Call only from effects or event handlers, never during render or SSR.
export function getPosts(): Post[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  let parsed: unknown;
  try { parsed = JSON.parse(raw); } catch { return []; }
  return Array.isArray(parsed) ? parsed.filter(isPost).sort((a, b) => b.createdAt - a.createdAt) : [];
}

function persist(posts: Post[]) {
  try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify(posts)); }
  catch { throw new Error("Your device could not save this post. Storage may be full or disabled; try a smaller file."); }
}

export function savePost(input: NewPost): Post {
  const post: Post = {
    ...input, username: input.username.trim() || "Anonymous", text: input.text.trim(),
    anime: input.anime.trim(), id: crypto.randomUUID(), likes: 0, createdAt: Date.now(),
  };
  if (!post.text && !post.media) throw new Error("Write something or add an image or video before posting.");
  if (!isPost(post)) throw new Error("Choose a valid image or video file.");
  persist([post, ...getPosts()]);
  return post;
}

export function toggleLike(id: string): Post[] {
  const posts = getPosts().map((post) => post.id === id ? { ...post, likes: post.likes + 1 } : post);
  persist(posts);
  return posts;
}

// 1500 -> "1.5K", 1000 -> "1K", 2400000 -> "2.4M", 42 -> "42"
export function formatLikes(n: number): string {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(".0", "") + "M";
  if (n >= 1_000) return (n / 1_000).toFixed(1).replace(".0", "") + "K";
  return n.toString();
}

const SAVED_KEY = "saved-posts";

// Call only from effects or event handlers, never during render or SSR.
export function getSavedIds(): string[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(SAVED_KEY);
  if (!raw) return [];
  let parsed: unknown;
  try { parsed = JSON.parse(raw); } catch { return []; }
  return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === "string") : [];
}

export function toggleSave(id: string): string[] {
  const saved = getSavedIds();
  const next = saved.includes(id) ? saved.filter((savedId) => savedId !== id) : [...saved, id];
  try { window.localStorage.setItem(SAVED_KEY, JSON.stringify(next)); }
  catch { throw new Error("Your device could not save this post. Storage may be full or disabled."); }
  return next;
}

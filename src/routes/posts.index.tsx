import { Link, createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { ImagePlus, LoaderCircle, MessageCircle, Moon, Newspaper, Send, Sun, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { formatLikes, getPosts, getSavedIds, savePost, toggleLike, toggleSave, type Post } from "@/lib/posts";
import { readPostMedia } from "@/lib/community-media";

export const Route = createFileRoute("/posts/")({
  head: () => ({ meta: [
    { title: "Community Posts — Anime World Kenya" },
    { name: "description", content: "Anime thoughts, images and videos from your own device-local community feed on Anime World Kenya." },
    { property: "og:title", content: "Community Posts — Anime World Kenya" },
    { property: "og:description", content: "Post your anime thoughts, pictures and videos, with no login needed." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: CommunityPosts,
});

function Media({ media, mediaType, alt }: Pick<Post, "media" | "mediaType"> & { alt: string }) {
  if (mediaType === "image") return <img src={media} alt={alt} className="max-h-96 w-full rounded-xl object-contain" />;
  if (mediaType === "video") return <video src={media} controls playsInline preload="metadata" className="max-h-96 w-full rounded-xl" aria-label={alt} />;
  return null;
}

const actionBase = "post-action flex-1 rounded-lg border-2 border-ink px-2 py-2 text-sm font-bold text-foreground transition-colors";

function CommunityPosts() {
  const [feed, setFeed] = useState<Post[]>([]);
  const [ready, setReady] = useState(false);
  const [username, setUsername] = useState("");
  const [text, setText] = useState("");
  const [anime, setAnime] = useState("");
  const [media, setMedia] = useState("");
  const [mediaType, setMediaType] = useState<Post["mediaType"]>("");
  const [reading, setReading] = useState(false);
  const [error, setError] = useState("");
  const [dark, setDark] = useState(false);
  const [savedIds, setSavedIds] = useState<string[]>(getSavedIds());
  const [showSavedOnly, setShowSavedOnly] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const fileVersion = useRef(0);

  useEffect(() => {
    try { setFeed(getPosts()); } catch { setError("Saved posts could not be opened. Please allow storage on this device."); }
    setSavedIds(getSavedIds());
    setDark(window.matchMedia("(prefers-color-scheme: dark)").matches);
    setReady(true);
    const onStorage = (event: StorageEvent) => {
      if (event.key === "anime-posts" || event.key === null) {
        try { setFeed(getPosts()); } catch { setError("Saved posts could not be opened."); }
      }
      if (event.key === "saved-posts" || event.key === null) setSavedIds(getSavedIds());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  function removeMedia() {
    fileVersion.current += 1;
    setMedia(""); setMediaType(""); setReading(false);
    if (fileInput.current) fileInput.current.value = "";
  }

  async function chooseMedia(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;
    const version = ++fileVersion.current;
    setError(""); setReading(true); setMedia(""); setMediaType("");
    try {
      const result = await readPostMedia(file);
      if (version === fileVersion.current) { setMedia(result.media); setMediaType(result.mediaType); }
    } catch (err) {
      if (version === fileVersion.current) setError(err instanceof Error ? err.message : "This file could not be read.");
    } finally { if (version === fileVersion.current) setReading(false); }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError("");
    try {
      const post = savePost({ username, text, anime, media, mediaType });
      setFeed((current) => [post, ...current]);
      setText(""); setAnime(""); removeMedia();
    } catch (err) { setError(err instanceof Error ? err.message : "Your post could not be saved."); }
  }

  function like(id: string) {
    try { setFeed(toggleLike(id)); setError(""); }
    catch (err) { setError(err instanceof Error ? err.message : "Your like could not be saved."); }
  }

  function save(id: string) {
    try { setSavedIds(toggleSave(id)); setError(""); }
    catch (err) { setError(err instanceof Error ? err.message : "Your saved list could not be saved."); }
  }

  async function share(post: Post) {
    const shareText = `${post.username} posted: ${post.text} | Anime: ${post.anime || "Anime"}`;
    const url = window.location.href;
    if (typeof navigator.share === "function") {
      try { await navigator.share({ title: "Check this Anime Post!", text: shareText, url }); }
      catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        setError("Your device could not share this post.");
      }
      return;
    }
    try {
      await navigator.clipboard.writeText(`${shareText} ${url}`);
      window.alert("Link copied! Share it anywhere!");
    } catch { setError("Your device could not copy the link. Please copy it from the address bar."); }
  }

  const visible = showSavedOnly ? feed.filter((post) => savedIds.includes(post.id)) : feed;

  return (
    <main className={`community-posts mx-auto max-w-xl px-4 py-8 text-foreground ${dark ? "dark" : ""}`}>
      <header className="mb-7 flex items-start justify-between gap-3">
        <div className="min-w-0">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border-2 border-ink bg-accent px-3 py-1 text-xs font-extrabold text-accent-foreground"><MessageCircle className="size-4" /> Kenya's anime corner</span>
          <h1 className="text-3xl leading-tight sm:text-4xl">Community Posts</h1>
        </div>
        <Button variant="paper" size="icon" onClick={() => setDark(!dark)} aria-label={dark ? "Use light mode" : "Use dark mode"} title={dark ? "Use light mode" : "Use dark mode"} className="shrink-0">
          {dark ? <Sun /> : <Moon />}
        </Button>
      </header>
      <form onSubmit={submit} className="space-y-4 border-y-2 border-ink py-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-2 text-sm font-extrabold">Username<Input value={username} onChange={(e) => setUsername(e.target.value)} placeholder="Anonymous" className="h-11 bg-paper text-foreground" /></label>
          <label className="space-y-2 text-sm font-extrabold">Anime name<Input value={anime} onChange={(e) => setAnime(e.target.value)} placeholder="e.g. Naruto" className="h-11 bg-paper text-foreground" /></label>
        </div>
        <Textarea value={text} onChange={(e) => setText(e.target.value)} aria-label="What's on your mind about anime?" placeholder="What's on your mind about anime?" className="min-h-32 resize-y bg-paper text-foreground" />
        <div className="flex items-center justify-between gap-3">
          <Button type="button" variant="paper" onClick={() => fileInput.current?.click()}><ImagePlus /> Add image / video</Button>
          {(media || reading) && <Button type="button" variant="ghost" size="icon" onClick={removeMedia} aria-label="Remove media" title="Remove media"><X /></Button>}
        </div>
        <input ref={fileInput} type="file" accept="image/*,video/*" onChange={chooseMedia} aria-label="Upload image or video" className="sr-only" />
        {reading && <p role="status" className="flex items-center gap-2 text-sm font-bold"><LoaderCircle className="size-4 animate-spin" /> Preparing media…</p>}
        {media && <Media media={media} mediaType={mediaType} alt="Post media preview" />}
        {error && <p role="alert" className="font-bold text-destructive">{error}</p>}
        <Button type="submit" variant="post" size="xl" className="w-full" disabled={!ready || reading || (!text.trim() && !media)}><Send /> Post</Button>
      </form>
      <div className="mt-8 flex gap-2">
        <button type="button" onClick={() => setShowSavedOnly(false)} aria-pressed={!showSavedOnly} className={`${actionBase} ${!showSavedOnly ? "bg-accent text-accent-foreground" : "bg-paper hover:bg-muted"}`}>All Posts</button>
        <button type="button" onClick={() => setShowSavedOnly(!showSavedOnly)} aria-pressed={showSavedOnly} className={`${actionBase} ${showSavedOnly ? "bg-accent text-accent-foreground" : "bg-paper hover:bg-muted"}`}>Saved 🔖</button>
      </div>
      <section aria-label="Community feed" aria-live="polite" className="mt-5 space-y-5">
        {!ready ? <p role="status" className="text-center font-bold">Loading posts…</p> : visible.length === 0 ? (
          <div className="py-8 text-center"><MessageCircle className="mx-auto mb-4 size-9 text-primary" /><p className="text-lg font-extrabold">{showSavedOnly ? "No saved posts yet. Tap 🔖 to save!" : "No posts yet. Be the first!"}</p></div>
        ) : visible.map((post) => {
          const saved = savedIds.includes(post.id);
          return (
            <article key={post.id} className="sticker overflow-hidden rounded-xl bg-paper p-5">
              <header className="mb-4 flex items-center gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary font-extrabold text-secondary-foreground" aria-hidden>{post.username.slice(0, 1).toUpperCase()}</span>
                <div className="min-w-0 flex-1"><p className="break-words font-extrabold">{post.username}</p>{post.anime && <p className="break-words text-sm font-bold text-kenya">{post.anime}</p>}<time dateTime={new Date(post.createdAt).toISOString()} className="text-xs text-muted-foreground">{new Date(post.createdAt).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</time></div>
                <Link to="/messages" search={{ user: post.username }} className="shrink-0 rounded-lg border-2 border-ink bg-paper px-2 py-1 text-xs font-bold hover:bg-muted" aria-label={`Message ${post.username}`}>✉️ Message</Link>
              </header>
              {post.text && <p className="mb-4 whitespace-pre-wrap break-words font-semibold">{post.text}</p>}
              <Media media={post.media} mediaType={post.mediaType} alt={`${post.anime || "Anime"} media by ${post.username}`} />
              <div className="mt-4 flex gap-2">
                <button type="button" onClick={() => like(post.id)} aria-label={`Like post by ${post.username}; ${post.likes} likes`} className={`${actionBase} bg-paper hover:bg-red-50`}>❤️ {formatLikes(post.likes)} Like</button>
                <button type="button" onClick={() => share(post)} aria-label={`Share post by ${post.username}`} className={`${actionBase} bg-paper hover:bg-blue-50`}>🔗 Share</button>
                <button type="button" onClick={() => save(post.id)} aria-pressed={saved} data-saved={saved} aria-label={saved ? `Unsave post by ${post.username}` : `Save post by ${post.username}`} className={`${actionBase} ${saved ? "border-yellow-400 bg-yellow-100" : "bg-paper hover:bg-yellow-50"}`}>🔖 {saved ? "Saved" : "Save"}</button>
              </div>
            </article>
          );
        })}
      </section>
      <Link to="/blog" className="mt-7 inline-flex items-center gap-2 text-sm font-extrabold text-primary hover:underline"><Newspaper className="size-4" /> Latest Blog Posts from Kenya</Link>
    </main>
  );
}

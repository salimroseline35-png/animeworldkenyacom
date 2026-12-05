import { beforeEach, describe, expect, it, vi } from "vitest";
import { formatLikes, getPosts, getSavedIds, savePost, toggleLike, toggleSave, type NewPost } from "@/lib/posts";
import { readPostMedia } from "@/lib/community-media";

const draft: NewPost = { username: "Roseline", anime: "Naruto", text: "My favourite anime!", media: "", mediaType: "" };

beforeEach(() => { localStorage.clear(); vi.restoreAllMocks(); });

describe("Community posts", () => {
  it("starts with the 10 seed posts", () => { expect(getPosts()).toHaveLength(10); });
  it("uses Anonymous for an empty username", () => {
    expect(savePost({ ...draft, username: "  " }).username).toBe("Anonymous");
  });
  it("saves posts under anime-posts and reads them after reload", () => {
    const post = savePost(draft);
    expect(JSON.parse(localStorage.getItem("anime-posts") ?? "[]")).toEqual([post]);
    expect(getPosts()).toEqual([post]);
  });
  it("returns new posts before older posts", () => {
    vi.spyOn(Date, "now").mockReturnValueOnce(1000).mockReturnValueOnce(2000);
    const first = savePost(draft);
    const second = savePost({ ...draft, text: "Another thought" });
    expect(getPosts().map((post) => post.id)).toEqual([second.id, first.id]);
  });
  it.each(["image", "video"] as const)("persists %s media", (mediaType) => {
    const media = `data:${mediaType}/${mediaType === "image" ? "png" : "mp4"};base64,YWJj`;
    savePost({ ...draft, mediaType, media });
    expect(getPosts()[0]?.media).toBe(media);
    expect(getPosts()[0]?.mediaType).toBe(mediaType);
  });
  it("starts at zero likes and persists a heart click", () => {
    const post = savePost(draft);
    expect(post.likes).toBe(0);
    toggleLike(post.id);
    expect(getPosts()[0]?.likes).toBe(1);
  });
  it("keeps other posts untouched when liking one", () => {
    vi.spyOn(Date, "now").mockReturnValueOnce(1000).mockReturnValueOnce(2000);
    const first = savePost(draft);
    const second = savePost({ ...draft, text: "Another thought" });
    const updated = toggleLike(second.id);
    expect(updated.find((post) => post.id === first.id)?.likes).toBe(0);
    expect(updated.find((post) => post.id === second.id)?.likes).toBe(1);
  });
  it("formats like counts as plain, K and M", () => {
    expect(formatLikes(0)).toBe("0");
    expect(formatLikes(42)).toBe("42");
    expect(formatLikes(999)).toBe("999");
    expect(formatLikes(1000)).toBe("1K");
    expect(formatLikes(1500)).toBe("1.5K");
    expect(formatLikes(2_000_000)).toBe("2M");
    expect(formatLikes(2_400_000)).toBe("2.4M");
  });
  it("saves a post under saved-posts and un-saves it on the second tap", () => {
    const post = savePost(draft);
    expect(getSavedIds()).toEqual([]);
    expect(toggleSave(post.id)).toEqual([post.id]);
    expect(JSON.parse(localStorage.getItem("saved-posts") ?? "[]")).toEqual([post.id]);
    expect(getSavedIds()).toEqual([post.id]);
    expect(toggleSave(post.id)).toEqual([]);
    expect(getSavedIds()).toEqual([]);
  });
  it("keeps saved posts in the order they were saved", () => {
    vi.spyOn(Date, "now").mockReturnValueOnce(1000).mockReturnValueOnce(2000);
    const first = savePost(draft);
    const second = savePost({ ...draft, text: "Another thought" });
    toggleSave(second.id);
    expect(toggleSave(first.id)).toEqual([second.id, first.id]);
  });
  it("handles corrupt saved-post data without crashing", () => {
    localStorage.setItem("saved-posts", "not json");
    expect(getSavedIds()).toEqual([]);
    localStorage.setItem("saved-posts", JSON.stringify([1, "ok", null]));
    expect(getSavedIds()).toEqual(["ok"]);
  });
  it("reports full storage without losing existing posts", () => {
    const post = savePost(draft);
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new DOMException("Full", "QuotaExceededError"); });
    expect(() => savePost(draft)).toThrow("Storage may be full or disabled");
    expect(getPosts()).toEqual([post]);
  });
  it("rejects an empty post but allows media-only posts", () => {
    expect(() => savePost({ ...draft, text: " " })).toThrow("Write something");
    expect(savePost({ ...draft, text: "", media: "data:image/png;base64,YWJj", mediaType: "image" }).text).toBe("");
  });
  it("handles corrupt saved data without crashing", () => {
    localStorage.setItem("anime-posts", "not json");
    expect(getPosts()).toEqual([]);
    localStorage.setItem("anime-posts", JSON.stringify([{ ...draft, media: "javascript:alert(1)" }]));
    expect(getPosts()).toEqual([]);
  });
  it.each(["image/png", "video/mp4"])("reads %s files into persistent media", async (type) => {
    const result = await readPostMedia(new File(["abc"], "upload", { type }));
    expect(result.mediaType).toBe(type.split("/")[0]);
    expect(result.media).toBe(`data:${type};base64,YWJj`);
  });
  it("rejects files that are neither images nor videos", async () => {
    await expect(readPostMedia(new File(["abc"], "file.txt", { type: "text/plain" }))).rejects.toThrow("Choose an image or video");
  });
});
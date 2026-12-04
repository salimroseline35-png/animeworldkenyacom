import { beforeEach, describe, expect, it, vi } from "vitest";
import { getPosts, likePost, savePost, type NewPost } from "@/lib/posts";
import { readPostMedia } from "@/lib/community-media";

const draft: NewPost = { username: "Roseline", anime: "Naruto", text: "My favourite anime!", media: "", mediaType: "" };

beforeEach(() => { localStorage.clear(); vi.restoreAllMocks(); });

describe("Community posts", () => {
  it("starts with an empty feed", () => { expect(getPosts()).toEqual([]); });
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
    likePost(post.id);
    expect(getPosts()[0]?.likes).toBe(1);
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
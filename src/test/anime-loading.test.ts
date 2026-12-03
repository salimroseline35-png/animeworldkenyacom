import { QueryClient } from "@tanstack/react-query";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ANIME_RETRIES, ANIME_TIMEOUT_MS, animeQuery, browseQuery, homeQuery, resolveTitles } from "@/lib/anilist";
import { fallbackBrowse, fallbackHome, POPULAR_ANIME } from "@/lib/anime-fallback";

afterEach(() => { vi.unstubAllGlobals(); vi.useRealTimers(); });

describe("anime loading reliability", () => {
  it("renders ten popular backups without making a blocked SSR list request", async () => {
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    const client = new QueryClient();
    const home = await client.ensureQueryData(homeQuery());
    expect(home.trending.media).toHaveLength(10);
    expect(home.trending.media.map((a) => a.id)).toContain(21);
    expect(home.fallback).toBe(true);
    expect((await client.ensureQueryData(browseQuery({ sort: "popular", page: 1 }))).Page.media).toHaveLength(10);
    expect(fetch).not.toHaveBeenCalled();
    client.clear();
  });

  it("returns ten saved posters immediately instead of throwing when offline", async () => {
    const fetch = vi.fn().mockRejectedValue(new Error("Service blocked"));
    vi.stubGlobal("fetch", fetch);
    const client = new QueryClient();
    const options = homeQuery();
    await client.ensureQueryData(options);
    await expect(client.fetchQuery({ ...options, retryDelay: 0 })).resolves.toEqual(fallbackHome());
    expect(ANIME_RETRIES).toBe(2);
    expect(fetch).toHaveBeenCalledTimes(1);
    expect(client.getQueryData(options.queryKey)?.trending.media).toHaveLength(10);
    client.clear();
  });

  it("replaces backups with real results when a manual retry succeeds", async () => {
    const live = { trending: { media: POPULAR_ANIME.slice(0, 1) }, season: { media: [] }, top: { media: [] } };
    const fetch = vi.fn().mockRejectedValueOnce(new Error("Offline"))
      .mockResolvedValue(new Response(JSON.stringify({ data: live }), { status: 200 }));
    vi.stubGlobal("fetch", fetch);
    const client = new QueryClient();
    const options = { ...homeQuery(), retryDelay: 0, staleTime: 0 };
    expect((await client.fetchQuery(options)).fallback).toBe(true);
    const data = await client.fetchQuery(options);
    expect(data.trending.media).toHaveLength(1);
    expect(data.fallback).toBeUndefined();
    expect(fetch).toHaveBeenCalledTimes(2);
    client.clear();
  });

  it("bounds slow requests to twelve seconds", async () => {
    vi.useFakeTimers();
    vi.stubGlobal("fetch", vi.fn((_url: string, init: RequestInit) => new Promise((_resolve, reject) => {
      init.signal?.addEventListener("abort", () => reject(new Error("Timed out")));
    })));
    const client = new QueryClient();
    const request = client.fetchQuery({ ...homeQuery(), retry: false });
    const assertion = expect(request).resolves.toEqual(fallbackHome());
    expect(ANIME_TIMEOUT_MS).toBe(12_000);
    await vi.advanceTimersByTimeAsync(12_000);
    await assertion;
    client.clear();
  });

  it("returns backups for HTTP 500 instead of an error", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ errors: [{ message: "Unavailable" }] }), { status: 500 })));
    const client = new QueryClient();
    await expect(client.fetchQuery(homeQuery())).resolves.toEqual(fallbackHome());
    client.clear();
  });

  it("returns backups for malformed successful responses", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({ data: { trending: null } }), { status: 200 })));
    const client = new QueryClient();
    await expect(client.fetchQuery(homeQuery())).resolves.toEqual(fallbackHome());
    client.clear();
  });

  it("provides at least ten valid posters in every homepage section", () => {
    const home = fallbackHome();
    for (const section of [home.trending, home.season, home.top]) {
      expect(section.media.length).toBeGreaterThanOrEqual(10);
      for (const anime of section.media) {
        expect(anime.id).toBeGreaterThan(0);
        expect(anime.title.english ?? anime.title.romaji).toBeTruthy();
        expect(anime.coverImage.large).toMatch(/^https:\/\//);
      }
    }
  });

  it("backup search and genre filters do not return unrelated anime", () => {
    const data = fallbackBrowse({ q: "Naruto", genre: "Action", sort: "popular", page: 8 });
    expect(data.Page.media.map((a) => a.id)).toEqual([20]);
    expect(data.Page.pageInfo).toEqual({ currentPage: 1, hasNextPage: false });
    expect(fallbackBrowse({ q: "no-such-show", sort: "popular", page: 1 }).Page.media).toHaveLength(0);
  });

  it("saved anime detail opens without a hosting-server request", async () => {
    const fetch = vi.fn();
    vi.stubGlobal("fetch", fetch);
    const client = new QueryClient();
    expect((await client.ensureQueryData(animeQuery(21)))?.id).toBe(21);
    expect(fetch).not.toHaveBeenCalled();
    client.clear();
  });

  it("match title lookups keep valid partial results and remove duplicates", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response(JSON.stringify({
      data: { p0: POPULAR_ANIME[0], p1: null, p2: POPULAR_ANIME[0] },
    }), { status: 404 })));
    const found = await resolveTitles(["ONE PIECE", "not-found", "ONE PIECE"]);
    expect(found.map((a) => a?.id ?? null)).toEqual([21, null, null]);
  });
});
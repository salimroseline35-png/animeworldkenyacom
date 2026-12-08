<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Project rules
- Keep Vite's asset base at `/` for the root-hosted site so shared stylesheets and images load on every page.
- Anime data comes keylessly from AniList through `src/lib/anilist.ts` queryOptions; the homepage uses non-suspending `useQuery` with saved initial data and catches failed or malformed responses into `fallbackHome()` so API outages cannot replace the page with an error. Other routes use `useSuspenseQuery` with bounded retries/timeouts and browser-only unknown detail reads. Never fetch AniList during SSR; keep backups explicitly labelled and preserve cached picks on refresh errors.
- Styling uses the sticker-pop design tokens and utilities in `src/styles.css` (`sticker`, `pop-hover`, button/badge variants); add new looks there, not as ad-hoc classes.
- AI matchmaker: the model call lives server-side (`src/lib/matchmaker.server.ts` via `matchmaker.functions.ts`) and returns only titles + reasons; the browser then resolves titles against AniList (`resolveTitles`), because AniList blocks requests from the hosting server.
- AI and social pages (/translate, /ask-ai, /meetups, /global-chat, /messages) are reachable only via `src/components/site/floating-menu.tsx` mounted in `__root.tsx`, never navbar links or home cards; /match stays direct-URL only.
- Social features are device-local: all state lives in localStorage through `src/lib/social.ts` (no backend, no keys); Translator uses MyMemory and Ask AI uses text.pollinations.ai from the browser, as the owner requested.
- Blog post comments live in the Lovable Cloud `post_comments` table (public read + insert, no sign-in, length limits enforced in the database and `src/lib/comments.ts`), read and written from the browser.
- Editorial articles live in `src/lib/blog-posts.ts` and are listed at `/blog`; preserve `/posts/$slug` article URLs so existing links keep working.
- Community posts use `src/lib/posts.ts` and the browser's `anime-posts` localStorage key; read storage after hydration and persist media as data URLs so uploads survive reloads without a backend.
- Every post carries an anime-only, playable `https://www.youtube.com/embed/<id>` video, and its cover picture is that same video's `i.ytimg.com/vi/<id>/maxresdefault.jpg` thumbnail, so a post never shows a picture or clip from another video.
- App installation state is shared by AppInstallProvider; the sole app-shell registrar is src/lib/pwa.ts with preview/iframe/dev guards, so installation controls agree and editor previews never cache stale app shells.
- Offline support uses vite-plugin-pwa generateSW in dist/client, NetworkFirst navigations excluding OAuth/API calls, and CacheFirst only hashed same-origin assets; never cache private API responses or external AI/video services.

import { Link, createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChatRoom } from "@/components/social/chat-room";
import { getPosts } from "@/lib/posts";
import { DEMO_REPLIES, DEMO_USERS, clock, getChatName, getDMs, getUnread, load, markUnread, sendDM, type ChatMsg, type DM } from "@/lib/social";

export const Route = createFileRoute("/messages")({
  validateSearch: (s: Record<string, unknown>): { user?: string } => (typeof s["user"] === "string" && s["user"] ? { user: s["user"] } : {}),
  head: () => ({ meta: [{ title: "Messages — Anime World Kenya" }, { name: "description", content: "Private messages with anime fans." }, { property: "og:title", content: "Messages — Anime World Kenya" }, { property: "og:description", content: "Private messages with anime fans." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Messages,
});

function Messages() {
  const { user } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [dms, setDms] = useState<Record<string, DM[]>>({});
  const [unread, setUnread] = useState<string[]>([]);
  const [people, setPeople] = useState<string[]>([]);
  const [q, setQ] = useState("");

  useEffect(() => {
    const me = getChatName();
    const names = new Set<string>();
    try { getPosts().forEach((p) => p.username && names.add(p.username)); } catch { /* ignore */ }
    load<ChatMsg[]>("global-chat", []).forEach((m) => names.add(m.username));
    Object.keys(getDMs()).forEach((n) => names.add(n));
    DEMO_USERS.forEach((n) => names.add(n));
    if (me) names.delete(me);
    setPeople([...names]); setDms(getDMs()); setUnread(getUnread());
    const sync = () => { setDms(getDMs()); setUnread(getUnread()); };
    window.addEventListener("social-change", sync);
    return () => window.removeEventListener("social-change", sync);
  }, []);

  useEffect(() => { if (user) markUnread(user, false); }, [user, dms]);

  const sorted = useMemo(() => {
    const all = user && !people.includes(user) ? [user, ...people] : people;
    const last = (n: string) => dms[n]?.at(-1)?.time ?? 0;
    return all.filter((n) => n.toLowerCase().includes(q.toLowerCase())).sort((a, b) => last(b) - last(a));
  }, [people, dms, q, user]);

  if (user) {
    return (
      <div className="mx-auto max-w-xl px-4 pt-6 pb-32">
        <div className="mb-3 flex items-center gap-3">
          <Button variant="paper" size="sm" onClick={() => navigate({ to: ".", search: {} })}>← Back</Button>
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-secondary font-extrabold">{user[0]?.toUpperCase()}</span>
          <div className="min-w-0"><p className="truncate font-extrabold">{user}</p><p className="text-xs font-bold text-kenya">● Online</p></div>
        </div>
        <ChatRoom
          bubbles={(dms[user] ?? []).map((m) => ({ mine: m.fromMe, text: m.text, time: m.time }))}
          chips={["Hi! 👋", "What anime do you like?", "Want to meet up?"]}
          onSend={(text) => {
            setDms({ ...sendDM(user, text) });
            if (DEMO_USERS.includes(user)) setTimeout(() => setDms({ ...sendDM(user, DEMO_REPLIES[Math.floor(Math.random() * DEMO_REPLIES.length)]!, false) }), 1000);
          }}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl px-4 pt-6 pb-32">
      <h1 className="mb-3 text-3xl">✉️ Messages</h1>
      <div className="mb-4 flex gap-2">
        <Button asChild variant="paper" size="sm"><Link to="/global-chat">🌍 Global Chat</Link></Button>
        <Button asChild variant="paper" size="sm"><Link to="/meetups">📍 Meetups</Link></Button>
      </div>
      <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search people..." aria-label="Search people" className="mb-4 h-11 bg-paper" />
      <ul className="sticker divide-y-2 divide-ink/10 rounded-xl bg-paper">
        {sorted.map((n) => {
          const last = dms[n]?.at(-1);
          return (
            <li key={n}><Link to="/messages" search={{ user: n }} className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 p-3 hover:bg-muted">
              <span className="grid size-11 place-items-center rounded-full bg-secondary font-extrabold">{n[0]?.toUpperCase()}</span>
              <span className="min-w-0"><span className="block truncate font-extrabold">{n}</span><span className="block truncate text-sm text-muted-foreground">{last ? (last.fromMe ? "You: " : "") + last.text : "Say hi 👋"}</span></span>
              <span className="flex flex-col items-end gap-1 text-xs text-muted-foreground">{last && clock(last.time)}{unread.includes(n) && <span className="size-3 rounded-full bg-red-600" aria-label="Unread" />}</span>
            </Link></li>
          );
        })}
        {sorted.length === 0 && <li className="p-4 text-center font-bold">No people found.</li>}
      </ul>
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ChatRoom } from "@/components/social/chat-room";
import { getChatName, load, store, type ChatMsg, type Meetup } from "@/lib/social";

export const Route = createFileRoute("/meetups")({
  head: () => ({ meta: [{ title: "Meetups — Anime World Kenya" }, { name: "description", content: "Create and join anime meetups in Kenya." }, { property: "og:title", content: "Meetups — Anime World Kenya" }, { property: "og:description", content: "Create and join anime meetups in Kenya." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Meetups,
});

const empty = { title: "", location: "", date: "", time: "", description: "", creator: "" };

function Meetups() {
  const [list, setList] = useState<Meetup[]>([]);
  const [joined, setJoined] = useState<string[]>([]);
  const [chats, setChats] = useState<Record<string, ChatMsg[]>>({});
  const [form, setForm] = useState(empty);
  const [showForm, setShowForm] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  useEffect(() => { setList(load("meetups", [])); setJoined(load("joined-meetups", [])); setChats(load("meetup-chats", {})); }, []);

  function create(e: FormEvent) {
    e.preventDefault();
    if (!form.title.trim() || !form.location.trim()) return;
    const m: Meetup = { ...form, creator: form.creator.trim() || "Anonymous", id: `${Date.now()}`, joined: 0 };
    const next = [m, ...list]; setList(next); store("meetups", next); setForm(empty); setShowForm(false);
  }
  function toggleJoin(id: string) {
    const isIn = joined.includes(id);
    const j = isIn ? joined.filter((x) => x !== id) : [...joined, id];
    const l = list.map((m) => (m.id === id ? { ...m, joined: Math.max(0, m.joined + (isIn ? -1 : 1)) } : m));
    setJoined(j); setList(l); store("joined-meetups", j); store("meetups", l);
  }

  const open = list.find((m) => m.id === openId);
  if (open) {
    const me = getChatName() || "Me";
    return (
      <div className="mx-auto max-w-xl px-4 pt-6 pb-32">
        <Button variant="paper" size="sm" onClick={() => setOpenId(null)}>← Back</Button>
        <h1 className="mt-3 mb-1 text-2xl">{open.title}</h1>
        <p className="mb-3 text-sm font-bold">📍 {open.location} · 📅 {open.date} {open.time}</p>
        <ChatRoom
          bubbles={(chats[open.id] ?? []).map((m) => ({ mine: m.username === me, name: m.username, text: m.text, time: m.time }))}
          chips={["I'm coming! 🙌", "Where exactly?", "What time?", "Can I bring a friend?"]}
          onSend={(text) => { const c = { ...chats, [open.id]: [...(chats[open.id] ?? []), { username: me, text, time: Date.now() }] }; setChats(c); store("meetup-chats", c); }}
        />
      </div>
    );
  }

  const field = (k: keyof typeof empty, label: string, type = "text") => (
    <label className="space-y-1 text-sm font-extrabold">{label}<Input type={type} value={form[k]} onChange={(e) => setForm({ ...form, [k]: e.target.value })} className="h-11 bg-paper" /></label>
  );
  return (
    <div className="mx-auto max-w-xl px-4 pt-6 pb-32">
      <div className="mb-5 flex items-center justify-between gap-3"><h1 className="text-3xl">📍 Meetups</h1>
        <Button variant="post" onClick={() => setShowForm(!showForm)}>{showForm ? "Cancel" : "+ Create Meetup"}</Button></div>
      {showForm && (
        <form onSubmit={create} className="sticker mb-6 space-y-3 rounded-xl bg-paper p-5">
          {field("title", "Title")}{field("location", "Location")}
          <div className="grid grid-cols-2 gap-3">{field("date", "Date", "date")}{field("time", "Time", "time")}</div>
          <label className="block space-y-1 text-sm font-extrabold">Description<Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="bg-paper" /></label>
          {field("creator", "Your Name")}
          <Button type="submit" variant="post" size="xl" className="w-full" disabled={!form.title.trim() || !form.location.trim()}>Create</Button>
        </form>
      )}
      {list.length === 0 && <p className="py-8 text-center text-lg font-extrabold">No meetups yet. Create the first one!</p>}
      <div className="space-y-4">{list.map((m) => {
        const isIn = joined.includes(m.id);
        return (
          <article key={m.id} className="sticker rounded-xl bg-paper p-5">
            <h2 className="mb-2 break-words text-xl">{m.title}</h2>
            <p className="font-bold">📍 {m.location}</p>
            <p className="font-bold">📅 {m.date} {m.time}</p>
            <p className="font-bold">👥 {m.joined} Joined</p>
            {m.description && <p className="my-2 whitespace-pre-wrap break-words">{m.description}</p>}
            <p className="text-sm text-muted-foreground">By {m.creator}</p>
            <div className="mt-3 flex gap-2">
              <Button variant={isIn ? "paper" : "post"} className="flex-1" onClick={() => toggleJoin(m.id)}>{isIn ? "Joined ✅" : "Join"}</Button>
              <Button variant="paper" className="flex-1" onClick={() => setOpenId(m.id)}>💬 Open Chat</Button>
            </div>
          </article>
        );
      })}</div>
    </div>
  );
}

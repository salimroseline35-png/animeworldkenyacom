import { Link, createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ChatRoom } from "@/components/social/chat-room";
import { getChatName, load, setChatName, store, type ChatMsg } from "@/lib/social";

export const Route = createFileRoute("/global-chat")({
  head: () => ({ meta: [{ title: "Global Chat — Anime World Kenya" }, { name: "description", content: "Chat with anime fans everywhere." }, { property: "og:title", content: "Global Chat — Anime World Kenya" }, { property: "og:description", content: "Chat with anime fans everywhere." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: GlobalChat,
});

const WELCOME: ChatMsg = { username: "AnimeBot", text: "Welcome to Global Chat! Say hi! 👋", time: Date.UTC(2026, 11, 1) };

function GlobalChat() {
  const [name, setName] = useState("");
  const [draft, setDraft] = useState("");
  const [editing, setEditing] = useState(false);
  const [msgs, setMsgs] = useState<ChatMsg[]>([]);
  const [online, setOnline] = useState(28);
  useEffect(() => { const n = getChatName(); setName(n); setEditing(!n); setMsgs(load<ChatMsg[]>("global-chat", [])); setOnline(12 + Math.floor(Math.random() * 34)); }, []);
  const shown = msgs.length ? msgs : [WELCOME];
  return (
    <div className="mx-auto max-w-xl px-4 pt-6 pb-32">
      <div className="mb-2 flex items-center justify-between gap-2">
        <h1 className="text-2xl sm:text-3xl">🌍 Global Chat - Everyone</h1>
        <Button asChild variant="paper" size="sm"><Link to="/meetups">📍 View Meetups</Link></Button>
      </div>
      <p className="mb-3 font-bold text-kenya">● {online} online</p>
      {editing ? (
        <form onSubmit={(e) => { e.preventDefault(); if (draft.trim()) { setChatName(draft.trim()); setName(draft.trim()); setEditing(false); } }} className="sticker mb-4 flex gap-2 rounded-xl bg-paper p-3">
          <Input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Enter your name" aria-label="Enter your name" className="h-11 bg-paper" />
          <Button type="submit" variant="post" className="h-11">Save</Button>
        </form>
      ) : (
        <p className="mb-3 flex items-center gap-2 font-bold">You are: {name} <Button variant="ghost" size="sm" onClick={() => { setDraft(name); setEditing(true); }}>Change</Button></p>
      )}
      <ChatRoom
        bubbles={shown.map((m) => ({ mine: m.username === name && !!name, name: m.username, text: m.text, time: m.time }))}
        chips={["Hi everyone! 👋", "Best anime? 🤔", "Anyone from Kisumu?", "What are you watching?"]}
        onSend={(text) => {
          if (!name) { setEditing(true); return; }
          const next = [...msgs, { username: name, text, time: Date.now() }];
          setMsgs(next); store("global-chat", next);
        }}
      />
    </div>
  );
}

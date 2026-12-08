import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { load, store } from "@/lib/social";

export const Route = createFileRoute("/ask-ai")({
  head: () => ({ meta: [{ title: "Ask AI — Anime World Kenya" }, { name: "description", content: "Ask the anime expert AI anything." }, { property: "og:title", content: "Ask AI — Anime World Kenya" }, { property: "og:description", content: "Ask the anime expert AI anything." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: AskAI,
});

type Msg = { role: "user" | "ai"; text: string };
const CHIPS = ["Best anime for beginners?", "Explain One Piece story", "How to draw anime?", "Translate 'I love anime' to Japanese"];

function AskAI() {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [thinking, setThinking] = useState(false);
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => setMsgs(load<Msg[]>("ai-chat", [])), []);
  useEffect(() => end.current?.scrollIntoView({ behavior: "smooth" }), [msgs, thinking]);

  async function ask(q: string) {
    const question = q.trim();
    if (!question || thinking) return;
    const next = [...msgs, { role: "user" as const, text: question }];
    setMsgs(next); store("ai-chat", next); setInput(""); setThinking(true);
    let answer = "AI is busy, try again";
    try {
      const res = await fetch("https://text.pollinations.ai/" + encodeURIComponent("You are a helpful anime expert assistant. Answer clearly and friendly. User question: " + question));
      const t = (await res.text()).trim();
      if (res.ok && t) answer = t;
    } catch { /* keep busy message */ }
    const done = [...next, { role: "ai" as const, text: answer }];
    setMsgs(done); store("ai-chat", done); setThinking(false);
  }

  return (
    <div className="mx-auto flex max-w-xl flex-col px-4 pt-6 pb-32">
      <div className="mb-4 flex items-center justify-between gap-3"><h1 className="text-3xl">💬 Ask AI</h1>
        <Button variant="paper" size="sm" onClick={() => { setMsgs([]); store("ai-chat", []); }}>Clear Chat</Button></div>
      <div className="sticker min-h-[50vh] space-y-3 rounded-xl bg-paper p-4">
        {msgs.length === 0 && <p className="text-center font-bold text-muted-foreground">Ask me anything about anime!</p>}
        {msgs.map((m, i) => (
          <div key={i} className={`max-w-[85%] whitespace-pre-wrap break-words rounded-2xl px-4 py-2 font-semibold ${m.role === "user" ? "ml-auto bg-bubble-me" : "bg-bubble-them"}`}>{m.text}</div>
        ))}
        {thinking && <p className="font-bold text-muted-foreground">AI is thinking...</p>}
        <div ref={end} />
      </div>
      <div className="my-3 flex flex-wrap gap-2">{CHIPS.map((c) => <Button key={c} variant="paper" size="sm" onClick={() => ask(c)}>{c}</Button>)}</div>
      <form onSubmit={(e: FormEvent) => { e.preventDefault(); ask(input); }} className="flex gap-2">
        <Input value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask anything..." className="h-11 bg-paper" aria-label="Your question" />
        <Button type="submit" variant="post" className="h-11" disabled={thinking || !input.trim()}>Send</Button>
      </form>
    </div>
  );
}

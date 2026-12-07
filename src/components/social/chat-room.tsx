import { useEffect, useRef, useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { clock } from "@/lib/social";

export type Bubble = { mine: boolean; name?: string; text: string; time: number };

export function ChatRoom({ bubbles, chips, onSend }: { bubbles: Bubble[]; chips: string[]; onSend: (text: string) => void }) {
  const [text, setText] = useState("");
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => end.current?.scrollIntoView({ behavior: "smooth" }), [bubbles.length]);
  const send = (t: string) => { if (t.trim()) { onSend(t.trim()); setText(""); } };
  return (
    <div>
      <div className="sticker h-[55vh] space-y-2 overflow-y-auto rounded-xl bg-paper p-3">
        {bubbles.map((b, i) => (
          <div key={i} className={`max-w-[80%] break-words rounded-2xl px-3 py-2 ${b.mine ? "ml-auto bg-bubble-me" : "bg-bubble-them"}`}>
            {b.name && <p className="text-xs font-extrabold text-primary">{b.name}</p>}
            <p className="whitespace-pre-wrap font-semibold">{b.text}</p>
            <p className="text-right text-[10px] text-muted-foreground">{clock(b.time)}</p>
          </div>
        ))}
        <div ref={end} />
      </div>
      <div className="my-3 flex flex-wrap gap-2">{chips.map((c) => <Button key={c} variant="paper" size="sm" onClick={() => send(c)}>{c}</Button>)}</div>
      <form onSubmit={(e: FormEvent) => { e.preventDefault(); send(text); }} className="flex gap-2">
        <Input value={text} onChange={(e) => setText(e.target.value)} placeholder="Type a message..." aria-label="Message" className="h-11 bg-paper" />
        <Button type="submit" variant="post" className="h-11" disabled={!text.trim()}>Send</Button>
      </form>
    </div>
  );
}

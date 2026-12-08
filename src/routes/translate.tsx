import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

export const Route = createFileRoute("/translate")({
  head: () => ({ meta: [{ title: "Translator — Anime World Kenya" }, { name: "description", content: "Translate anime words between English, Swahili, Japanese and more." }, { property: "og:title", content: "Translator — Anime World Kenya" }, { property: "og:description", content: "Translate anime words between English, Swahili, Japanese and more." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: Translator,
});

const LANGS = [["en", "English"], ["sw", "Swahili"], ["fr", "French"], ["es", "Spanish"], ["ja", "Japanese"], ["ko", "Korean"], ["zh-CN", "Chinese"], ["de", "German"], ["hi", "Hindi"], ["ar", "Arabic"], ["pt", "Portuguese"], ["lg", "Luganda"]] as const;
const sel = "h-11 w-full rounded-lg border-2 border-ink bg-paper px-2 font-bold text-ink";

function Translator() {
  const [text, setText] = useState("");
  const [from, setFrom] = useState("en");
  const [to, setTo] = useState("sw");
  const [result, setResult] = useState("");
  const [status, setStatus] = useState("");

  async function translate(target = to) {
    if (!text.trim()) return;
    setTo(target); setStatus("Translating..."); setResult("");
    try {
      const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${from}|${target}`);
      const json = await res.json();
      const out = json?.responseData?.translatedText;
      if (!res.ok || typeof out !== "string") throw new Error();
      setResult(out); setStatus("");
    } catch { setStatus("Translation failed, try again"); }
  }

  return (
    <div className="mx-auto max-w-xl px-4 pt-8 pb-32">
      <h1 className="mb-6 text-3xl">🌐 Translator</h1>
      <div className="sticker space-y-4 rounded-xl bg-paper p-5">
        <Textarea value={text} onChange={(e) => setText(e.target.value)} placeholder="Type text..." className="min-h-28 bg-paper" />
        <div className="grid grid-cols-2 gap-3">
          <label className="text-sm font-extrabold">From<select value={from} onChange={(e) => setFrom(e.target.value)} className={sel}>{LANGS.map(([c, n]) => <option key={c} value={c}>{n}</option>)}</select></label>
          <label className="text-sm font-extrabold">To<select value={to} onChange={(e) => setTo(e.target.value)} className={sel}>{LANGS.map(([c, n]) => <option key={c} value={c}>{n}</option>)}</select></label>
        </div>
        <Button variant="post" size="xl" className="w-full" onClick={() => translate()} disabled={!text.trim() || status === "Translating..."}>Translate</Button>
        <div className="flex flex-wrap gap-2">
          <Button variant="paper" size="sm" onClick={() => translate("sw")}>Translate to Swahili</Button>
          <Button variant="paper" size="sm" onClick={() => translate("ja")}>Translate to Japanese</Button>
        </div>
        <div className="min-h-20 rounded-lg border-2 border-ink bg-muted p-3 font-semibold" aria-live="polite">
          {status ? <p className={status.startsWith("Translation failed") ? "text-destructive" : ""}>{status}</p> : result || <span className="text-muted-foreground">Result appears here</span>}
        </div>
        {result && <Button variant="paper" size="sm" onClick={() => navigator.clipboard.writeText(result).then(() => alert("Copied!"), () => {})}>📋 Copy</Button>}
      </div>
    </div>
  );
}

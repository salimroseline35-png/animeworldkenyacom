import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { getUnread } from "@/lib/social";
import { InstallButton } from "./app-install";
import { Button } from "@/components/ui/button";

const items = [
  { to: "/translate", icon: "🌐", label: "Translator", cls: "bg-fab-translate" },
  { to: "/ask-ai", icon: "💬", label: "Ask AI", cls: "bg-fab-ask" },
  { to: "/meetups", icon: "📍", label: "Meetups", cls: "bg-fab-meet" },
  { to: "/global-chat", icon: "🌍", label: "Global Chat", cls: "bg-fab-global" },
  { to: "/messages", icon: "✉️", label: "Messages", cls: "bg-fab-dm" },
] as const;

export function FloatingMenu() {
  const [open, setOpen] = useState(false);
  const [unread, setUnread] = useState(0);
  useEffect(() => {
    const sync = () => setUnread(getUnread().length);
    sync();
    window.addEventListener("social-change", sync);
    window.addEventListener("storage", sync);
    return () => { window.removeEventListener("social-change", sync); window.removeEventListener("storage", sync); };
  }, []);
  return (
    <div className="app-floating-menu fixed z-50 flex flex-col items-end gap-3">
      {open && <InstallButton floating />}
      {items.map((it, i) => (
        <Link key={it.to} to={it.to} onClick={() => setOpen(false)} tabIndex={open ? 0 : -1} aria-hidden={!open}
          style={{ transitionDelay: open ? `${(items.length - i) * 30}ms` : "0ms" }}
          className={`flex items-center gap-2 transition-all duration-200 ${open ? "scale-100 opacity-100" : "pointer-events-none translate-y-4 scale-50 opacity-0"}`}>
          <span className="rounded-full bg-white px-3 py-1 text-sm font-extrabold text-ink shadow-md">{it.label}</span>
          <span className={`relative grid size-[55px] place-items-center rounded-full border-2 border-ink text-2xl shadow-lg ${it.cls}`}>
            {it.icon}
            {it.to === "/messages" && unread > 0 && <span className="absolute right-0 top-0 size-3.5 rounded-full border-2 border-white bg-red-600" aria-label="Unread messages" />}
          </span>
        </Link>
      ))}
      <Button variant="ghost" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close menu" : "Open AI & chats menu"}
        className={`relative grid size-[60px] place-items-center rounded-full border-2 border-ink bg-fab text-3xl shadow-xl transition-transform ${open ? "rotate-12" : ""}`}>
        🤖
        {!open && unread > 0 && <span className="absolute right-0 top-0 size-3.5 rounded-full border-2 border-white bg-red-600" />}
      </Button>
    </div>
  );
}

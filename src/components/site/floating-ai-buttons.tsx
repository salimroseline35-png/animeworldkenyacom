import { Link } from "@tanstack/react-router";
import { useState } from "react";

// AI entry points live here only: no navbar link, no homepage card.
const ACTIONS = [
  { to: "/match", emoji: "🌐", label: "Translator", colour: "bg-ai-translate text-ai-translate-foreground", delay: "delay-75" },
  { to: "/match", emoji: "💬", label: "Ask AI", colour: "bg-ai-ask text-ai-ask-foreground", delay: "delay-0" },
] as const;

export function FloatingAiButtons() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3">
      <div className={`flex flex-col items-end gap-3 transition-opacity duration-300 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}>
        {ACTIONS.map((action) => (
          <Link
            key={action.label}
            to={action.to}
            onClick={() => setOpen(false)}
            tabIndex={open ? 0 : -1}
            aria-hidden={!open}
            className={`flex origin-bottom items-center gap-2 transition-all duration-300 ease-out ${action.delay} ${
              open ? "translate-y-0 scale-100 opacity-100" : "translate-y-3 scale-0 opacity-0"
            }`}
          >
            <span className="whitespace-nowrap rounded-full border-2 border-ink bg-paper px-3 py-1 text-xs font-extrabold text-foreground shadow-pop-sm">
              {action.label}
            </span>
            <span className={`grid size-[55px] shrink-0 place-items-center rounded-full border-2 border-ink text-2xl shadow-pop ${action.colour}`} aria-hidden>
              {action.emoji}
            </span>
          </Link>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-label={open ? "Close AI tools" : "Open AI tools"}
        title={open ? "Close AI tools" : "Open AI tools"}
        className="grid size-[60px] shrink-0 place-items-center rounded-full border-2 border-ink bg-ai-fab text-3xl text-ai-fab-foreground shadow-pop-lg transition-transform duration-200 hover:scale-105 active:scale-95"
      >
        🤖
      </button>
    </div>
  );
}

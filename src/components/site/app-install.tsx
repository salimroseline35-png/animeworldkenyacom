import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { initializeAppWorker } from "@/lib/pwa";

interface InstallPrompt extends Event {
  prompt(): Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}
const InstallContext = createContext({ installed: true, install: () => {} });

export function AppInstallProvider({ children }: { children: ReactNode }) {
  const [installed, setInstalled] = useState(true);
  const [mobile, setMobile] = useState(false);
  const [ios, setIos] = useState(false);
  const [prompt, setPrompt] = useState<InstallPrompt | null>(null);
  const [instructions, setInstructions] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const standalone = window.matchMedia("(display-mode: standalone)");
    const iosNavigator = navigator as Navigator & { standalone?: boolean };
    const sync = () => setInstalled(standalone.matches || iosNavigator.standalone === true);
    sync();
    setMobile(/Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && window.matchMedia("(max-width: 767px)").matches));
    setIos(/iPhone|iPad|iPod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1));
    const before = (event: Event) => { event.preventDefault(); setPrompt(event as InstallPrompt); };
    const done = () => { setInstalled(true); setPrompt(null); setInstructions(false); };
    window.addEventListener("beforeinstallprompt", before);
    window.addEventListener("appinstalled", done);
    standalone.addEventListener("change", sync);
    void initializeAppWorker().catch(() => {});
    return () => {
      window.removeEventListener("beforeinstallprompt", before);
      window.removeEventListener("appinstalled", done);
      standalone.removeEventListener("change", sync);
    };
  }, []);

  async function install() {
    if (installed || busy) return;
    if (!prompt) { setInstructions(true); return; }
    setBusy(true);
    try {
      await prompt.prompt();
      const choice = await prompt.userChoice;
      if (choice.outcome === "accepted") setDismissed(true);
    } catch { setInstructions(true); }
    finally { setPrompt(null); setBusy(false); }
  }

  return (
    <InstallContext.Provider value={{ installed, install }}>
      {!installed && mobile && !dismissed && (
        <aside className="app-install-banner border-t-2 border-ink bg-paper" aria-label="Install Anime Social">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3">
            <div className="flex min-w-0 items-center gap-2"><img src="/icon-192.png" alt="" className="size-10 rounded-lg" /><span className="font-extrabold">Anime Social</span></div>
            <div className="flex items-center gap-2">
              <Button variant="app" disabled={busy} onClick={install}>📲 Install App</Button>
              <Button variant="ghost" size="icon" aria-label="Dismiss install banner" onClick={() => setDismissed(true)}><X /></Button>
            </div>
          </div>
        </aside>
      )}
      {children}
      <Dialog open={instructions} onOpenChange={setInstructions}>
        <DialogContent className="max-w-sm rounded-lg border-2 border-ink bg-paper">
          <img src="/icon-192.png" className="size-16 rounded-lg" alt="Anime Social" />
          <DialogTitle>Install Anime Social</DialogTitle>
          <DialogDescription>{ios ? "Open this site in Safari, tap Share, then Add to Home Screen and Add." : "Open this site in Chrome or Edge, then choose Install app or Add to Home screen from the browser menu."}</DialogDescription>
          <p className="text-sm text-muted-foreground">Offline pages are available after you open them in the published app. AI, translation and online videos still need internet.</p>
          <Button variant="app" onClick={() => setInstructions(false)}>Got it</Button>
        </DialogContent>
      </Dialog>
    </InstallContext.Provider>
  );
}

export function InstallButton({ floating = false }: { floating?: boolean }) {
  const { installed, install } = useContext(InstallContext);
  if (installed) return null;
  return <Button variant={floating ? "ghost" : "app"} onClick={install} aria-label="Install app" className={floating ? "h-auto gap-2 p-0 hover:bg-transparent" : "rounded-full font-extrabold"}>
    {floating ? <><span className="rounded-full bg-paper px-3 py-1 text-sm font-extrabold text-ink shadow-pop-sm">Install</span><span className="grid size-[55px] place-items-center rounded-full border-2 border-ink bg-app text-2xl text-app-foreground shadow-pop">📲</span></> : "📲 Install"}
  </Button>;
}
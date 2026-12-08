import { fireEvent, render, screen, waitFor, cleanup } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { AppInstallProvider, InstallButton } from "@/components/site/app-install";
import { refuseAppWorker } from "@/lib/pwa-policy";

vi.mock("@/lib/pwa", () => ({ initializeAppWorker: vi.fn(async () => {}) }));
afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe("app worker safety", () => {
  it("never registers in development, iframe previews, or when switched off", () => {
    expect(refuseAppWorker(false, "animeworldkenyacom.lovable.app", false, "")).toBe(true);
    expect(refuseAppWorker(true, "animeworldkenyacom.lovable.app", true, "")).toBe(true);
    expect(refuseAppWorker(true, "animeworldkenyacom.lovable.app", false, "?sw=off")).toBe(true);
  });
  it.each(["id-preview--abc.lovable.app", "preview-v2--abc.gpt-eng.com", "preview--abc.gptengineer.run", "project--abc-dev.lovable.app", "test.lovableproject.com", "lovableproject-dev.com", "test.beta.lovable.dev"])("refuses built preview %s", (host) => {
    expect(refuseAppWorker(true, host, false, "")).toBe(true);
  });
  it("allows the published app and custom domains", () => {
    expect(refuseAppWorker(true, "animeworldkenyacom.lovable.app", false, "")).toBe(false);
    expect(refuseAppWorker(true, "preview-v2--shop.example.com", false, "")).toBe(false);
  });
});

describe("installation flow", () => {
  it("invokes the captured browser installation prompt exactly once", async () => {
    render(<AppInstallProvider><InstallButton /></AppInstallProvider>);
    const event = new Event("beforeinstallprompt", { cancelable: true });
    const prompt = vi.fn(async () => {});
    Object.assign(event, { prompt, userChoice: Promise.resolve({ outcome: "accepted" }) });
    fireEvent(window, event);
    fireEvent.click(screen.getByRole("button", { name: "Install app" }));
    await waitFor(() => expect(prompt).toHaveBeenCalledTimes(1));
    expect(event.defaultPrevented).toBe(true);
  });
  it("hides installation controls when the app is installed", async () => {
    render(<AppInstallProvider><InstallButton /></AppInstallProvider>);
    expect(screen.getByRole("button", { name: "Install app" })).toBeInTheDocument();
    fireEvent(window, new Event("appinstalled"));
    expect(screen.queryByRole("button", { name: "Install app" })).not.toBeInTheDocument();
  });
  it("offers iPhone home-screen installation without a browser prompt", () => {
    vi.spyOn(navigator, "userAgent", "get").mockReturnValue("iPhone Safari");
    render(<AppInstallProvider><InstallButton /></AppInstallProvider>);
    fireEvent.click(screen.getByRole("button", { name: "Install app" }));
    expect(screen.getByRole("dialog")).toHaveTextContent("Safari, tap Share, then Add to Home Screen and Add.");
  });
});
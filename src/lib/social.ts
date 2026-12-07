export type ChatMsg = { username: string; text: string; time: number };
export type DM = { fromMe: boolean; text: string; time: number };
export type Meetup = { id: string; title: string; location: string; date: string; time: string; description: string; creator: string; joined: number };

const has = () => typeof window !== "undefined" && typeof localStorage !== "undefined";
export function load<T>(key: string, fallback: T): T {
  if (!has()) return fallback;
  try { const v = localStorage.getItem(key); return v === null ? fallback : (JSON.parse(v) as T); } catch { return fallback; }
}
export function store(key: string, value: unknown) {
  try { localStorage.setItem(key, JSON.stringify(value)); window.dispatchEvent(new Event("social-change")); } catch { /* storage full */ }
}
export const clock = (t: number) => new Date(t).toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });

export const DEMO_USERS = ["AnimeFan_Kisumu", "OtakuQueen", "NarutoLover", "GojoFan"];
export const DEMO_REPLIES = ["Ooh nice! What anime are you watching? 😍", "For real?! I love that one too!", "We should meet at the next meetup!", "Haha same 😂"];

export const getChatName = () => load<string>("chat-username", "");
export const setChatName = (n: string) => store("chat-username", n);

export const getDMs = () => load<Record<string, DM[]>>("private-chats", {});
export function sendDM(user: string, text: string, fromMe = true) {
  const all = getDMs();
  all[user] = [...(all[user] ?? []), { fromMe, text, time: Date.now() }];
  store("private-chats", all);
  if (!fromMe) markUnread(user, true);
  return all;
}
export const getUnread = () => load<string[]>("unread-dms", []);
export function markUnread(user: string, unread: boolean) {
  const u = getUnread().filter((x) => x !== user);
  store("unread-dms", unread ? [...u, user] : u);
}

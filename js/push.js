// Rappels de révision (Web Push). Demande l'autorisation, abonne l'appareil et enregistre l'abonnement dans Supabase.
import { VAPID_PUBLIC_KEY } from "./config.js";
import { getClient, session } from "./sync.js";

const dec = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)), c => c.charCodeAt(0));
export const supported = () => "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
export const standalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
export const isIOS = () => /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

export async function current() {
  if (!supported()) return null;
  const reg = await navigator.serviceWorker.ready;
  return reg.pushManager.getSubscription();
}

export async function enable(hour) {
  const s = await session(); if (!s) throw new Error("compte");
  const perm = await Notification.requestPermission();
  if (perm !== "granted") throw new Error("refus");
  const reg = await navigator.serviceWorker.ready;
  const sub = (await reg.pushManager.getSubscription()) || await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: dec(VAPID_PUBLIC_KEY) });
  const j = sub.toJSON();
  const c = await getClient();
  const { error } = await c.from("push_subs").upsert({ user_id: s.user.id, endpoint: j.endpoint, p256dh: j.keys.p256dh, auth: j.keys.auth, hour, tz: Intl.DateTimeFormat().resolvedOptions().timeZone || "Europe/Brussels" }, { onConflict: "endpoint" });
  if (error) throw error;
  return true;
}

export async function disable() {
  const sub = await current(); if (!sub) return;
  const c = await getClient();
  if (c && await session()) await c.from("push_subs").delete().eq("endpoint", sub.endpoint);
  await sub.unsubscribe();
}

// Worker Cloudflare : sert le site (fichiers statiques) et envoie les rappels de révision chaque heure.
// Secrets à définir dans Cloudflare (jamais dans le code) : VAPID_PRIVATE_KEY, SUPABASE_SECRET_KEY.
import { sendPush } from "./webpush.js";

const sbHeaders = env => {
  const h = { apikey: env.SUPABASE_SECRET_KEY, "Content-Type": "application/json" };
  if (env.SUPABASE_SECRET_KEY.startsWith("eyJ")) h.Authorization = `Bearer ${env.SUPABASE_SECRET_KEY}`; // ancienne clé service_role (JWT)
  return h;
};
async function sb(env, path, init = {}) {
  const r = await fetch(`${env.SUPABASE_URL}/rest/v1/${path}`, { ...init, headers: { ...sbHeaders(env), ...(init.headers || {}) } });
  if (!r.ok) throw new Error(`Supabase ${r.status}`);
  return r.status === 204 ? null : r.json();
}
function local(tz, d = new Date()) {
  try {
    const hour = +new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", hourCycle: "h23" }).format(d);
    const day = new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
    return { hour, day };
  } catch { return null; }
}
function message(data, day) {
  const goal = (data && data.settings && data.settings.goal) || 20;
  const done = (data && data.days && data.days[day]) || 0;
  if (done >= goal) return null;
  const now = Date.now();
  const due = data && data.q ? Object.values(data.q).filter(r => r && (r.wrong || (r.box > 0 && r.due <= now))).length : 0;
  if (done === 0) return { title: "Route du permis", body: due ? `Ta séance du jour t’attend : ${due} question${due > 1 ? "s" : ""} à revoir.` : `Ton objectif du jour : ${goal} questions. On s’y met ?` };
  return { title: "Route du permis", body: `Encore ${goal - done} question${goal - done > 1 ? "s" : ""} pour atteindre ton objectif du jour.` };
}

async function remind(env) {
  if (!env.VAPID_PRIVATE_KEY || !env.SUPABASE_SECRET_KEY) return;
  const subs = await sb(env, "push_subs?select=id,user_id,endpoint,p256dh,auth,hour,tz");
  const cache = new Map();
  for (const s of subs) {
    const l = local(s.tz); if (!l || l.hour !== s.hour) continue;
    if (!cache.has(s.user_id)) { const rows = await sb(env, `progress?select=data&user_id=eq.${encodeURIComponent(s.user_id)}`); cache.set(s.user_id, rows[0] ? rows[0].data : null); }
    const msg = message(cache.get(s.user_id), l.day); if (!msg) continue;
    try {
      const r = await sendPush({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, msg, env);
      if (r.status === 404 || r.status === 410) await sb(env, `push_subs?id=eq.${s.id}`, { method: "DELETE" }); // abonnement expiré
    } catch (e) { /* on passe à l'abonné suivant */ }
  }
}

export default {
  async fetch(request, env) { return env.ASSETS.fetch(request); },
  async scheduled(event, env, ctx) { ctx.waitUntil(remind(env)); },
};

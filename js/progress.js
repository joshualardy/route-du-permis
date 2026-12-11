// Modèle de progression (v3), validation, migration et fusion entre appareils.
export const VERSION = 3;
// Répétition espacée : intervalle (en jours) avant de revoir une question selon sa « boîte ».
export const INTERVALS = [0, 1, 3, 7, 14, 30];
export const MASTER_BOX = 3; // une question est maîtrisée après 3 bonnes réponses espacées

export const blank = () => ({
  v: VERSION, xp: 0, streak: 0, bestStreak: 0,
  best: {},        // meilleur score de défi par module (sur 10)
  q: {},           // id -> {n, ok, wn, last, wrong, t, box, due}
  read: {},        // chapitre -> horodatage de lecture complète
  days: {},        // "AAAA-MM-JJ" -> nombre de réponses
  daily: {},       // "AAAA-MM-JJ" -> défi du jour terminé (score)
  badges: {},      // id -> horodatage
  exams: [],       // {id, d, pts, ok, fn, fg}
  levelTest: null, // {d, score, n, byMod}
  settings: { region: "BXL", goal: 20 },
  updated: 0, dirty: false
});

const num = (x, max = 1e13) => { x = +x; return Number.isFinite(x) && x >= 0 ? Math.min(x, max) : 0; };
const OLD_THEME = { sig: "m2", prio: "m3", vit: "m4", dep: "m5", stat: "m6", auto: "m7", vul: "m8", cond: "m10" };
const dayRe = /^\d{4}-\d{2}-\d{2}$/;

export function clean(o, validIds, moduleIds, chapterIds) {
  const s = blank();
  if (!o || typeof o !== "object") return s;
  s.xp = num(o.xp); s.streak = num(o.streak); s.bestStreak = num(o.bestStreak);
  s.updated = num(o.updated); s.dirty = !!o.dirty;
  if (o.best && typeof o.best === "object") for (const [k, v] of Object.entries(o.best)) {
    const m = moduleIds.includes(k) ? k : OLD_THEME[k];
    if (m && num(v) > 0) s.best[m] = Math.max(s.best[m] || 0, num(v, 10));
  }
  if (o.q && typeof o.q === "object") for (const id of Object.keys(o.q)) {
    if (!validIds.has(id)) continue;
    const r = o.q[id] || {};
    s.q[id] = { n: num(r.n, 1e6), ok: num(r.ok, 1e6), wn: num(r.wn ?? Math.max(0, (r.n || 0) - (r.ok || 0)), 1e6), last: num(r.last), wrong: !!r.wrong, t: num(r.t), box: num(r.box ?? (r.ok > 0 && !r.wrong ? 1 : 0), 5), due: num(r.due) };
  }
  if (o.read && typeof o.read === "object") for (const [k, v] of Object.entries(o.read)) if (chapterIds.has(k)) s.read[k] = num(v);
  for (const key of ["days", "daily"]) if (o[key] && typeof o[key] === "object") for (const [k, v] of Object.entries(o[key])) if (dayRe.test(k)) s[key][k] = num(v, 1e5);
  if (o.badges && typeof o.badges === "object") for (const [k, v] of Object.entries(o.badges)) if (/^[a-z0-9-]{1,30}$/.test(k)) s.badges[k] = num(v);
  if (Array.isArray(o.exams)) s.exams = o.exams.slice(-50).map(e => ({ id: String(e.id || e.d || "").slice(0, 40), d: num(e.d), pts: num(e.pts, 50), ok: !!e.ok, fn: num(e.fn, 50), fg: num(e.fg, 50) })).filter(e => e.id);
  if (o.levelTest && typeof o.levelTest === "object") {
    const byMod = {}; for (const m of moduleIds) if (o.levelTest.byMod && o.levelTest.byMod[m]) byMod[m] = [num(o.levelTest.byMod[m][0], 100), num(o.levelTest.byMod[m][1], 100)];
    s.levelTest = { d: num(o.levelTest.d), score: num(o.levelTest.score, 100), n: num(o.levelTest.n, 100), byMod };
  }
  if (o.settings && typeof o.settings === "object") {
    if (["BXL", "WAL", "VLA"].includes(o.settings.region)) s.settings.region = o.settings.region;
    if ([10, 20, 40].includes(+o.settings.goal)) s.settings.goal = +o.settings.goal;
    if (Number.isInteger(o.settings.pushHour) && o.settings.pushHour >= 0 && o.settings.pushHour < 24) s.settings.pushHour = o.settings.pushHour;
  }
  if (Array.isArray(o.wrong)) for (const id of o.wrong) if (validIds.has(id)) { s.q[id] = s.q[id] || { n: 1, ok: 0, wn: 1, last: num(o.updated), wrong: true, t: 0, box: 0, due: 0 }; s.q[id].wrong = true; }
  return s;
}

export function merge(a, b) {
  const m = blank();
  const newer = a.updated >= b.updated ? a : b;
  m.xp = Math.max(a.xp, b.xp); m.bestStreak = Math.max(a.bestStreak, b.bestStreak); m.streak = newer.streak;
  for (const t of new Set([...Object.keys(a.best), ...Object.keys(b.best)])) m.best[t] = Math.max(a.best[t] || 0, b.best[t] || 0);
  for (const id of new Set([...Object.keys(a.q), ...Object.keys(b.q)])) { const x = a.q[id], y = b.q[id]; m.q[id] = !x ? { ...y } : !y ? { ...x } : (x.last >= y.last ? { ...x } : { ...y }); }
  for (const key of ["read", "days", "daily", "badges"]) for (const k of new Set([...Object.keys(a[key]), ...Object.keys(b[key])])) m[key][k] = Math.max(a[key][k] || 0, b[key][k] || 0);
  const ex = new Map(); for (const e of [...a.exams, ...b.exams]) ex.set(e.id, e); m.exams = [...ex.values()].sort((p, q) => p.d - q.d).slice(-50);
  m.levelTest = !a.levelTest ? b.levelTest : !b.levelTest ? a.levelTest : (a.levelTest.d >= b.levelTest.d ? a.levelTest : b.levelTest);
  m.settings = { ...newer.settings };
  m.updated = Math.max(a.updated, b.updated);
  return m;
}

export const today = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const wrongIds = s => Object.keys(s.q).filter(id => s.q[id].wrong);

// Met à jour une question après une réponse (répétition espacée).
export function record(s, id, ok, ms) {
  const r = s.q[id] || { n: 0, ok: 0, wn: 0, last: 0, wrong: false, t: 0, box: 0, due: 0 };
  const now = Date.now();
  r.n++; r.last = now; r.t += Math.min(ms, 120000);
  // Une bonne réponse ne fait monter la boîte que si la révision était due : on ne maîtrise pas une notion en répondant juste trois fois de suite le même jour.
  if (ok) { r.ok++; if (r.box === 0 || now >= r.due) r.box = Math.min(5, r.box + 1); r.wrong = false; }
  else { r.wn++; r.box = 0; r.wrong = true; }
  r.due = now + INTERVALS[r.box] * 864e5;
  s.q[id] = r;
  const d = today(); s.days[d] = (s.days[d] || 0) + 1;
  return r;
}

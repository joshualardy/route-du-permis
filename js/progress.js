// Modèle de progression, validation et fusion entre appareils.
export const VERSION = 2;

export const blank = () => ({
  v: VERSION, xp: 0, streak: 0, bestStreak: 0,
  best: {},          // meilleur score de défi par thème
  q: {},             // par question : n tentatives, ok réussites, last horodatage, wrong (dans l'atelier), t temps total en ms
  exams: [],         // {id, d, pts, ok, fn, fg}
  updated: 0, dirty: false
});

const num = (x, max = 1e12) => { x = +x; return Number.isFinite(x) && x >= 0 ? Math.min(x, max) : 0; };

// Nettoie toute donnée venant du disque, d'un fichier importé ou du serveur.
export function clean(o, validIds, themeIds) {
  const s = blank();
  if (!o || typeof o !== "object") return s;
  s.xp = num(o.xp); s.streak = num(o.streak); s.bestStreak = num(o.bestStreak);
  s.updated = num(o.updated); s.dirty = !!o.dirty;
  if (o.best && typeof o.best === "object") for (const t of themeIds) if (num(o.best[t]) > 0) s.best[t] = num(o.best[t], 10);
  if (o.q && typeof o.q === "object") for (const id of Object.keys(o.q)) {
    if (!validIds.has(id)) continue;
    const r = o.q[id] || {};
    s.q[id] = { n: num(r.n, 1e6), ok: num(r.ok, 1e6), last: num(r.last), wrong: !!r.wrong, t: num(r.t) };
  }
  if (Array.isArray(o.exams)) s.exams = o.exams.slice(-50).map(e => ({
    id: String(e.id || e.d || "").slice(0, 40), d: num(e.d), pts: num(e.pts, 50), ok: !!e.ok, fn: num(e.fn, 50), fg: num(e.fg, 50)
  })).filter(e => e.id);
  // Ancien format (version Claude) : liste "wrong" d'identifiants
  if (Array.isArray(o.wrong)) for (const id of o.wrong) if (validIds.has(id)) {
    s.q[id] = s.q[id] || { n: 1, ok: 0, last: num(o.updated), wrong: true, t: 0 }; s.q[id].wrong = true;
  }
  return s;
}

// Fusion de deux progressions (appareil et serveur). Rien n'est perdu :
// pour chaque question, la donnée la plus récente gagne ; les meilleurs scores et les examens s'additionnent.
export function merge(a, b) {
  const m = blank();
  m.xp = Math.max(a.xp, b.xp); m.bestStreak = Math.max(a.bestStreak, b.bestStreak);
  m.streak = (a.updated >= b.updated ? a : b).streak;
  for (const t of new Set([...Object.keys(a.best), ...Object.keys(b.best)])) m.best[t] = Math.max(a.best[t] || 0, b.best[t] || 0);
  for (const id of new Set([...Object.keys(a.q), ...Object.keys(b.q)])) {
    const x = a.q[id], y = b.q[id];
    m.q[id] = !x ? { ...y } : !y ? { ...x } : (x.last >= y.last ? { ...x } : { ...y });
  }
  const ex = new Map();
  for (const e of [...a.exams, ...b.exams]) ex.set(e.id, e);
  m.exams = [...ex.values()].sort((p, q) => p.d - q.d).slice(-50);
  m.updated = Math.max(a.updated, b.updated);
  return m;
}

export const wrongIds = s => Object.keys(s.q).filter(id => s.q[id].wrong);

import { APP_VERSION } from "./config.js";
import * as store from "./store.js";
import { blank, clean, merge, wrongIds, record, today, MASTER_BOX } from "./progress.js";
import * as sync from "./sync.js";
import { signSVG } from "./signs.js";
import { sceneSVG } from "./scenes.js";
import * as push from "./push.js";

const $ = s => document.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };
const pct = x => Math.round(x * 100);
const plural = (n, w) => `${n} ${w}${n > 1 ? "s" : ""}`;

let MODS = [], CHS = {}, Q = [], QBY = {}, SIGNS = [], SIGNBY = {}, EXAM = null, SRC = {}, REG = null;
let S = blank();

/* ---------- chargement ---------- */
async function boot() {
  const get = u => fetch(u).then(r => { if (!r.ok) throw new Error(u); return r.json(); });
  const [course, q, sg, ex, src, reg] = await Promise.all(["content/course.json", "content/questions.json", "content/signs.json", "config/exam.json", "content/sources.json", "config/regions.json"].map(get));
  MODS = course.modules; MODS.forEach(m => m.chapters.forEach(c => { c.mod = m.id; CHS[c.id] = c; }));
  Q = q.questions; QBY = Object.fromEntries(Q.map(x => [x.id, x]));
  SIGNS = sg.signs; SIGNBY = Object.fromEntries(SIGNS.map(s => [s.code, s]));
  EXAM = ex; SRC = src.sources; REG = reg;
  S = clean(await store.load(), new Set(Q.map(x => x.id)), MODS.map(m => m.id), new Set(Object.keys(CHS)));
  store.persist();
  $("#about").textContent = `Version ${APP_VERSION}. Contenu vérifié le ${course.checked} sur le texte consolidé du Code de la route (arrêté royal du 1er décembre 1975) et l’arrêté royal du 30 septembre 2005 sur les degrés d’infraction. ${Q.filter(active).length} questions actives, toutes sourcées. ${Q.filter(x => x.status === "conseil").length} conseils hors examen. ${Q.filter(x => x.status === "a_verifier").length} questions en attente de vérification.`;
  renderSettings(); go("home");
  initSync();
}

/* ---------- sauvegarde ---------- */
let saveT = null;
function save() { S.updated = Date.now(); S.dirty = true; store.save(S); clearTimeout(saveT); saveT = setTimeout(syncNow, 2500); }

/* ---------- règles ---------- */
const active = q => q.status === "verifie";
const usable = q => q.status === "verifie" || q.status === "conseil";
const qsOfCh = id => Q.filter(q => q.ch === id && usable(q));
const qsOfMod = id => Q.filter(q => q.mod === id && usable(q));
const box = id => (S.q[id] ? S.q[id].box : 0);
function mastery(list) { const a = list.filter(active); if (!a.length) return null; return a.reduce((s, q) => s + Math.min(box(q.id), MASTER_BOX), 0) / (a.length * MASTER_BOX); }
const seen = list => list.some(q => S.q[q.id]);
function chStatus(c) {
  const qs = qsOfCh(c.id), m = mastery(qs);
  if (!qs.length) return S.read[c.id] ? "lu" : "nouveau";
  if (!seen(qs) && !S.read[c.id]) return "nouveau";
  if (m >= .8) return "maitrise";
  const now = Date.now();
  if (qs.some(q => S.q[q.id] && (S.q[q.id].wrong || (S.q[q.id].box > 0 && S.q[q.id].due <= now)))) return "revoir";
  return "encours";
}
const ST_LABEL = { nouveau: "Non commencé", encours: "En cours", revoir: "À revoir", maitrise: "Maîtrisé", lu: "Lu" };
const modHasQ = m => qsOfMod(m.id).length > 0;
const defiSize = m => Math.min(10, qsOfMod(m.id).length);
const stars = (n, total) => { if (!total) return 0; const p = n / total; return p >= 1 ? 3 : p >= .9 ? 2 : p >= .8 ? 1 : 0; };
const passed = m => !modHasQ(m) || stars(S.best[m.id] || 0, defiSize(m)) > 0;
const unlocked = i => MODS.slice(0, i).every(passed);
const examOpen = () => MODS.every(passed);
function overall() { const ms = MODS.map(m => mastery(qsOfMod(m.id))).filter(x => x !== null); return ms.length ? ms.reduce((a, b) => a + b, 0) / ms.length : 0; }
function theoryRead() { const red = Object.values(CHS).filter(c => c.status === "redige"); return red.length ? red.filter(c => S.read[c.id]).length / red.length : 0; }
const LEVELS = [[0, "Piéton"], [.1, "Cycliste"], [.3, "Apprenti conducteur"], [.55, "Conducteur"], [.8, "Prêt pour l’examen"]];
function level() { const o = overall(); let l = LEVELS[0]; for (const x of LEVELS) if (o >= x[0]) l = x; if (l[1] === "Prêt pour l’examen" && !S.exams.some(e => e.ok)) l = LEVELS[3]; return { name: l[1], idx: LEVELS.indexOf(l) + 1, o }; }
function streakDays() { let n = 0; const d = new Date(); if (!S.days[today(d)]) d.setDate(d.getDate() - 1); while (S.days[today(d)]) { n++; d.setDate(d.getDate() - 1); } return n; }
function weekCount() { const d = new Date(); const dow = (d.getDay() + 6) % 7; let n = 0; for (let i = 0; i <= dow; i++) { const x = new Date(d); x.setDate(d.getDate() - i); n += S.days[today(x)] || 0; } return n; }
const WEEK_GOAL = () => S.settings.goal * 5;

/* ---------- recommandation ---------- */
function dueList() { const now = Date.now(); return Q.filter(q => usable(q) && S.q[q.id] && (S.q[q.id].wrong || (S.q[q.id].box > 0 && S.q[q.id].due <= now))); }
function nextChapter() {
  for (const m of MODS) for (const c of m.chapters) { const st = chStatus(c); if (c.status === "redige" && (st === "nouveau" || (st === "encours" && !S.read[c.id]))) return c; }
  for (const m of MODS) for (const c of m.chapters) if (["encours", "revoir"].includes(chStatus(c))) return c;
  return null;
}
function recommendation() {
  const due = dueList();
  if (due.length >= 5) return { text: `${plural(due.length, "question")} à revoir aujourd’hui.`, act: "session", label: "Lancer ma séance" };
  const c = nextChapter();
  if (c) return { text: `Prochain chapitre : ${c.title} (module ${MODS.find(m => m.id === c.mod).n}).`, act: "chapter:" + c.id, label: S.read[c.id] ? "Revoir le chapitre" : "Lire le chapitre" };
  if (examOpen()) return { text: "Tous les modules sont réussis. Passe un examen blanc.", act: "exam", label: "Passer l’examen" };
  return { text: "Fais une séance de révision mélangée.", act: "session", label: "Lancer ma séance" };
}

/* ---------- navigation ---------- */
let cur = "home", stack = [];
function show(id) { document.querySelectorAll(".screen").forEach(s => s.classList.toggle("on", s.id === id)); cur = id; const tab = { home: "home", library: "library", lesson: "library", module: "home", dash: "dash", settings: "settings" }[id]; document.querySelectorAll(".tab").forEach(t => t.classList.toggle("on", t.dataset.tab === tab)); $("#tabbar").classList.toggle("hidden", id === "play" || id === "result"); window.scrollTo(0, 0); }
function go(id) { if (id === "home") renderHome(); if (id === "library") renderLibrary(); if (id === "dash") renderDash(); if (id === "settings") renderSync(); show(id); }

/* ---------- accueil : carte ---------- */
const ROW = 118, XS = [.5, .74, .5, .26];
const CAR = '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="11" y="4" width="18" height="32" rx="6" fill="#d7262e" stroke="#fff" stroke-width="2"/><rect x="14" y="10" width="12" height="7" rx="2" fill="#bcd3f5"/><rect x="14" y="24" width="12" height="5" rx="2" fill="#bcd3f5"/></svg>';
let mapRO = null;
function renderMap() {
  const m = $("#map"), n = MODS.length + 1, H = n * ROW + 40; m.style.height = H + "px"; m.textContent = "";
  const pts = [...Array(n)].map((_, i) => ({ x: XS[i % 4], y: 40 + i * ROW + ROW / 2 - 20 }));
  let curI = MODS.findIndex((md, i) => unlocked(i) && !passed(md)); if (curI < 0) curI = MODS.length;
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); svg.setAttribute("aria-hidden", "true"); m.appendChild(svg);
  const place = (node, p) => { node.style.left = p.x * 100 + "%"; node.style.top = p.y + "px"; };
  const label = (p, title, sub, isStars) => {
    const l = el("div", "lab"); l.style.top = p.y + "px";
    if (p.x > .5) { l.classList.add("r"); l.style.right = `calc(${(1 - p.x) * 100}% + 50px)`; } else l.style.left = `calc(${p.x * 100}% + 50px)`;
    l.appendChild(el("strong", null, title)); l.appendChild(el("span", isStars ? "st" : null, sub)); m.appendChild(l);
  };
  MODS.forEach((md, i) => {
    const p = pts[i], has = modHasQ(md), b = S.best[md.id] || 0, st = stars(b, defiSize(md)), lk = !unlocked(i), soon = !md.chapters.length;
    const node = el("button", "node" + (st ? " done" : "") + (lk ? " lock" : "") + (soon ? " soon" : "") + (i === curI ? " cur" : ""), String(md.n));
    node.dataset.mod = md.id; node.setAttribute("aria-label", `Module ${md.n}, ${md.name}${lk ? ", verrouillé" : ""}`); place(node, p); m.appendChild(node);
    const mm = mastery(qsOfMod(md.id));
    label(p, md.name, soon ? "Bientôt" : st ? "★".repeat(st) + "☆".repeat(3 - st) + (mm !== null ? `  ${pct(mm)} %` : "") : lk ? "Verrouillé" : has ? (b ? `Défi ${b}/${defiSize(md)}` : "À faire") : "Cours", !!st);
  });
  const p = pts[n - 1], eo = examOpen();
  const ex = el("button", "node exam" + (eo ? "" : " lock") + (curI === MODS.length ? " cur" : "")); ex.dataset.exam = "1";
  ex.setAttribute("aria-label", "Examen blanc" + (eo ? "" : ", verrouillé")); ex.appendChild(el("span", null, "Examen")); place(ex, p); m.appendChild(ex);
  const l = el("div", "lab r"); l.style.top = p.y + "px"; l.style.right = `calc(${(1 - p.x) * 100}% + 54px)`;
  l.appendChild(el("strong", null, "Examen blanc")); l.appendChild(el("span", null, eo ? `${EXAM.questions} questions` : "Réussis les modules")); m.appendChild(l);
  const cp = pts[Math.min(curI, n - 1)], car = el("div", "car"); car.innerHTML = CAR; car.style.left = cp.x * 100 + "%"; car.style.top = (cp.y - 56) + "px"; m.appendChild(car);
  const draw = () => {
    const W = m.clientWidth; let d = `M${pts[0].x * W},0 L${pts[0].x * W},${pts[0].y}`;
    for (let i = 1; i < n; i++) { const a = pts[i - 1], b = pts[i], my = (a.y + b.y) / 2; d += ` C${a.x * W},${my} ${b.x * W},${my} ${b.x * W},${b.y}`; }
    d += ` L${pts[n - 1].x * W},${H}`;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.innerHTML = `<path d="${d}" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="54" transform="translate(0,5)"/><path d="${d}" fill="none" stroke="#3a3f47" stroke-width="50" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="14 12" opacity=".9"/>`;
  };
  draw(); if (mapRO) mapRO.disconnect(); mapRO = new ResizeObserver(draw); mapRO.observe(m);
}
function renderHome() {
  const lv = level(), dToday = S.days[today()] || 0, goal = S.settings.goal;
  $("#stats").innerHTML = `<span class="stat"><b>${esc(lv.name)}</b></span><span class="stat"><b>${pct(lv.o)} %</b>maîtrisé</span><span class="stat"><b>${Math.min(dToday, goal)}/${goal}</b>aujourd’hui</span><span class="stat"><b>${streakDays()}</b>jour${streakDays() > 1 ? "s" : ""} de suite</span>`;
  const r = recommendation();
  $("#reco").innerHTML = `<h3>Ta prochaine séance</h3><p>${esc(r.text)}</p><div class="row"><button class="btn" data-act="${esc(r.act)}">${esc(r.label)}</button><button class="btn alt" data-act="daily">${S.daily[today()] ? "Défi du jour fait" : "Défi du jour"}</button></div>`;
  renderMap();
  const last = S.exams[S.exams.length - 1];
  $("#examCard").innerHTML = `<h3>Test de niveau et examen blanc</h3><p>Le test de niveau (30 questions, sans chrono) mesure ce que tu sais déjà, module par module.${S.levelTest ? ` Dernier test : ${S.levelTest.score}/${S.levelTest.n}.` : ""} L’examen blanc reprend le barème de Bruxelles : ${EXAM.questions} questions, ${EXAM.secondsPerQuestion} secondes chacune, ${EXAM.passMark}/${EXAM.maxPoints} pour réussir.${last ? ` Dernier examen : ${last.pts}/${EXAM.maxPoints}, ${last.ok ? "réussi" : "raté"}.` : ""}</p><div class="row"><button class="btn alt" data-act="leveltest">Test de niveau</button><button class="btn red" data-act="exam" ${examOpen() ? "" : "disabled"}>Examen blanc</button></div>${examOpen() ? "" : '<p class="small">L’examen blanc s’ouvre quand chaque module qui a des questions est réussi (80 % au défi).</p>'}`;
}

/* ---------- module ---------- */
let curMod = null;
function openModule(id) {
  const m = MODS.find(x => x.id === id); curMod = m; const i = MODS.indexOf(m), lk = !unlocked(i);
  $("#mTitle").textContent = `Module ${m.n}`; $("#mHead").textContent = m.name; $("#mSub").textContent = m.sub;
  const mm = mastery(qsOfMod(m.id));
  $("#mBody").innerHTML = (m.chapters.length ? `<ul class="chlist">${m.chapters.map((c, k) => { const st = chStatus(c), cm = mastery(qsOfCh(c.id)); return `<li><button class="chrow" data-ch="${c.id}"><span class="chn">${m.n}.${k + 1}</span><span class="cht"><strong>${esc(c.title)}</strong><span class="small">${ST_LABEL[st]}${cm !== null ? ` · ${pct(cm)} %` : ""}${S.read[c.id] ? " · lu" : ""}${c.status === "provisoire" ? " · version courte" : ""}</span></span><span class="badge st-${st}"></span></button></li>`; }).join("")}</ul>` : `<div class="card"><p>Ce module arrive dans un prochain lot. Ses règles seront vérifiées sur le texte officiel avant publication.</p></div>`)
    + (modHasQ(m) ? `<div class="card"><h3>Défi du module</h3><p>${defiSize(m)} questions tirées de tout le module. 80 % pour réussir${lk ? ". Réussis d’abord les modules précédents pour ouvrir ce défi" : ""}.${mm !== null ? ` Maîtrise actuelle : ${pct(mm)} %.` : ""}</p><button class="btn" data-act="defi" ${lk ? "disabled" : ""}>Lancer le défi</button></div>` : "");
  show("module");
}

/* ---------- leçons ---------- */
function refs(r) { return r && r.length ? `<span class="ref">${esc(r.join(" · "))}</span>` : ""; }
function statusTag(b) { return b.status === "conseil" ? '<span class="tag conseil">Conseil</span>' : b.status === "a_verifier" ? '<span class="tag averif">À vérifier</span>' : ""; }
function signCard(code) { const s = SIGNBY[code]; if (!s) return ""; return `<figure class="sign"><div class="signimg">${signSVG(code, s.name)}</div><figcaption><b>${esc(code)}</b> ${esc(s.name)}${s.note ? `<span class="small">${esc(s.note)}</span>` : ""}</figcaption></figure>`; }
function regionTable() {
  const rs = REG.regions; const mine = S.settings.region;
  return `<div class="scroll"><table class="tbl"><thead><tr><th>Région</th><th>Agglomération</th><th>Hors agglomération</th><th>Autoroute</th></tr></thead><tbody>${Object.entries(rs).map(([k, r]) => `<tr class="${k === mine ? "mine" : ""}"><td>${esc(r.name)}${k === mine ? " (ta Région)" : ""}</td><td class="num">${r.agglo} km/h</td><td class="num">${r.horsAgglo} km/h</td><td class="num">${r.autoroute} km/h</td></tr>`).join("")}</tbody></table></div><span class="ref">art. 11 · règles régionales · Police.be</span>`;
}
function block(b) {
  switch (b.t) {
    case "p": return `<p>${esc(b.text)}${statusTag(b)}${refs(b.refs)}</p>`;
    case "list": return `<ul class="blist">${b.items.map(i => `<li>${esc(i)}</li>`).join("")}</ul>${refs(b.refs)}`;
    case "def": return `<dl class="def"><dt>${esc(b.term)}</dt><dd>${esc(b.text)}${refs(b.refs)}</dd></dl>`;
    case "case": return `<div class="case"><p class="sit">${esc(b.sit)}</p><p class="do">${esc(b.do)}</p>${refs(b.refs)}</div>`;
    case "signs": return `<div class="signgrid">${b.codes.map(signCard).join("")}</div>`;
    case "catalog": return `<div class="signgrid">${SIGNS.filter(s => s.fam === b.fam).map(s => signCard(s.code)).join("")}</div>`;
    case "scene": return `<figure class="scenefig">${sceneSVG(b.scene, b.caption)}<figcaption>${esc(b.caption)}</figcaption></figure>`;
    case "table": return `<div class="scroll"><table class="tbl"><thead><tr>${b.head.map(h => `<th>${esc(h)}</th>`).join("")}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>${refs(b.refs)}`;
    case "note": return `<p class="note ${b.kind}">${esc(b.text)}</p>`;
    case "regions": return regionTable();
    default: return "";
  }
}
let curCh = null, readObs = null;
function openChapter(id, anchor) {
  const c = CHS[id]; curCh = c; const m = MODS.find(x => x.id === c.mod), k = m.chapters.indexOf(c);
  $("#lTitle").textContent = `${m.n}.${k + 1} ${m.name}`; $("#lHead").textContent = c.title;
  $("#lSub").textContent = c.status === "provisoire" ? "Version courte, en attente de réécriture complète. Les règles affichées sont vérifiées." : `Vérifié le ${c.checked} sur le Code de la route en vigueur.`;
  $("#toc").innerHTML = c.sections.length > 3 ? c.sections.map((s, i) => `<a href="#s-${i}" data-sec="${i}">${esc(s.title)}</a>`).join("") : "";
  $("#lBody").innerHTML = c.sections.map((s, i) => `<section class="lsec" id="s-${i}"><h3>${esc(s.title)}</h3>${s.blocks.map(block).join("")}</section>`).join("") + (c.id === "m1c3" ? `<section class="lsec"><h3>Vitesses par défaut selon ta Région</h3>${regionTable()}</section>` : "") + '<div id="readEnd"></div>';
  const n = qsOfCh(id).length;
  $("#lGo").textContent = n ? `Vérifier ma compréhension (${Math.min(n, 8)} questions)` : "Retour au module";
  $("#lGo").dataset.act = n ? "practice" : "backmod";
  show("lesson");
  if (anchor) setTimeout(() => { const t = document.getElementById(anchor); if (t) t.scrollIntoView(); }, 50);
  if (readObs) readObs.disconnect();
  readObs = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting) && !S.read[id]) { S.read[id] = Date.now(); save(); checkBadges(); } }, { rootMargin: "0px 0px 100px 0px" });
  readObs.observe($("#readEnd"));
}

/* ---------- bibliothèque et recherche ---------- */
let INDEX = null;
function buildIndex() {
  INDEX = [];
  for (const m of MODS) m.chapters.forEach(c => c.sections.forEach((s, i) => s.blocks.forEach(b => {
    const txt = b.t === "p" ? b.text : b.t === "list" ? b.items.join(" ") : b.t === "def" ? b.term + " : " + b.text : b.t === "case" ? b.sit + " " + b.do : b.t === "table" ? b.rows.flat().join(" ") : b.t === "note" ? b.text : "";
    if (txt) INDEX.push({ ch: c.id, sec: i, title: c.title + " · " + s.title, txt, def: b.t === "def" ? b.term : null });
  })));
  for (const s of SIGNS) INDEX.push({ ch: s.ch, sec: null, title: `Panneau ${s.code}`, txt: s.name + " " + s.note, sign: s.code });
}
const norm = s => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
function search(qs) {
  if (!INDEX) buildIndex();
  const words = norm(qs).split(/\s+/).filter(w => w.length > 1); if (!words.length) return [];
  return INDEX.map(e => { const t = norm(e.txt + " " + e.title); const sc = words.reduce((a, w) => a + (t.includes(w) ? 1 : 0), 0) + (e.def && words.some(w => norm(e.def).includes(w)) ? 2 : 0) + (e.sign && words.some(w => norm(e.sign) === w) ? 3 : 0); return { e, sc }; })
    .filter(x => x.sc >= words.length).sort((a, b) => b.sc - a.sc).slice(0, 30).map(x => x.e);
}
function renderLibrary() {
  $("#libList").innerHTML = MODS.map(m => `<details class="libmod" ${m.id === (curMod && curMod.id) ? "open" : ""}><summary><span class="chn">${m.n}</span><span><strong>${esc(m.name)}</strong><span class="small">${m.chapters.length ? plural(m.chapters.length, "chapitre") : "Bientôt"}</span></span></summary>${m.chapters.map((c, k) => `<button class="chrow" data-ch="${c.id}"><span class="chn">${m.n}.${k + 1}</span><span class="cht"><strong>${esc(c.title)}</strong><span class="small">${ST_LABEL[chStatus(c)]}${c.status === "provisoire" ? " · version courte" : ""}</span></span></button>`).join("")}</details>`).join("");
}
function renderSearch(v) {
  const box = $("#libResults");
  if (!v.trim()) { box.innerHTML = ""; $("#libList").classList.remove("hidden"); return; }
  $("#libList").classList.add("hidden");
  const r = search(v);
  box.innerHTML = r.length ? r.map(e => `<button class="hit" data-ch="${e.ch}" ${e.sec !== null ? `data-sec="${e.sec}"` : ""}>${e.sign ? `<span class="resimg">${signSVG(e.sign)}</span>` : ""}<span><strong>${esc(e.title)}</strong><span class="small">${esc(e.txt.slice(0, 140))}${e.txt.length > 140 ? "…" : ""}</span></span></button>`).join("") : `<p class="small">Aucun résultat. Essaie un autre mot, par exemple « priorité », « C35 » ou « zone bleue ».</p>`;
}

/* ---------- questions ---------- */
let G = null, tick = null;
function refLine(q) {
  if (!q.refs.length) return q.status === "conseil" ? "Conseil de sécurité, hors examen." : "";
  return `Référence : ${q.refs.join(" · ")}. Source : ${q.sources.map(s => SRC[s] ? SRC[s].title : s).join(" ; ")}.`;
}
function start(mode, list, title, extra = {}) {
  if (!list.length) { toast("Aucune question disponible ici pour l’instant."); return; }
  G = { mode, title, list: list.map(q => ({ q, ord: q.type === "vf" ? [0, 1] : shuffle(q.o.map((_, k) => k)) })), i: 0, ans: [], t0: 0, ...extra };
  $("#pTitle").textContent = title; $("#tWrap").classList.toggle("hidden", mode !== "exam"); show("play"); ask();
}
function optHTML(q, k) { return q.type === "signpick" ? `<span class="optsign">${signSVG(q.o[k])}</span>` : `<span>${esc(q.o[k])}</span>`; }
function ask() {
  clearInterval(tick); const it = G.list[G.i], n = G.list.length, q = it.q;
  $("#pNum").textContent = (G.i + 1) + " / " + n; $("#pBar").style.width = (G.i / n * 100) + "%";
  $("#pFig").innerHTML = q.type === "sign" ? `<div class="qsign">${signSVG(q.sign, "Panneau à identifier")}</div>` : q.type === "scene" ? `<div class="qscene">${sceneSVG(q.scene)}</div>` : "";
  $("#pQ").textContent = q.q; $("#pFb").innerHTML = ""; $("#pNext").innerHTML = "";
  $("#pOpts").className = "opts" + (q.type === "signpick" ? " picks" : "");
  $("#pOpts").innerHTML = it.ord.map((k, j) => `<button class="opt" data-j="${j}"><span class="k">${"ABC"[j]}</span>${optHTML(q, k)}</button>`).join("");
  G.t0 = Date.now();
  if (G.mode === "exam") {
    const T = EXAM.secondsPerQuestion * 1000, t0 = Date.now(); $("#tBar").style.width = "100%"; $("#tLeft").textContent = EXAM.secondsPerQuestion + " s";
    tick = setInterval(() => { const left = Math.max(0, T - (Date.now() - t0)); $("#tBar").style.width = (left / T * 100) + "%"; $("#tLeft").textContent = Math.ceil(left / 1000) + " s"; if (!left) { clearInterval(tick); answer(-1); } }, 100);
  }
}
function errorKind(q) {
  const r = S.q[q.id]; if (!r) return "";
  const chWrong = qsOfCh(q.ch).filter(x => S.q[x.id] && S.q[x.id].wrong).length;
  if (chWrong >= 3) return `Notion à retravailler : ${chWrong} questions du chapitre « ${CHS[q.ch].title} » sont en erreur.`;
  if (r.wn >= 2) return "Erreur récurrente : tu as déjà raté cette question. Relis la règle avant de continuer.";
  if (r.ok > 0) return "Erreur ponctuelle : tu avais déjà réussi cette question.";
  return "";
}
function answer(j) {
  const it = G.list[G.i], q = it.q; if (G.ans[G.i] !== undefined) return;
  const pick = j < 0 ? -1 : it.ord[j], ok = pick === q.a; G.ans[G.i] = pick;
  const btns = [...document.querySelectorAll("#pOpts .opt")]; btns.forEach(b => b.disabled = true);
  record(S, q.id, ok, Date.now() - G.t0);
  if (ok) { S.xp += 10 * (q.lvl || 1); S.streak++; S.bestStreak = Math.max(S.bestStreak, S.streak); } else S.streak = 0;
  save();
  if (G.mode === "exam" || G.mode === "level") { clearInterval(tick); if (j >= 0) btns[j].classList.add("pick"); setTimeout(nextQ, G.mode === "exam" ? 350 : 250); return; }
  btns.forEach((b, k) => { if (it.ord[k] === q.a) b.classList.add("good"); else if (k === j) b.classList.add("wrong"); });
  const tags = (q.g ? '<span class="tag grave">Faute grave à l’examen</span>' : "") + (q.status === "conseil" ? '<span class="tag conseil">Conseil</span>' : "");
  const others = q.o.map((_, k) => k).filter(k => k !== q.a && q.eo && q.eo[k]);
  const why = others.length ? `<ul class="why">${others.map(k => `<li${k === pick ? ' class="me"' : ""}><b>${q.type === "signpick" ? esc(q.o[k]) : esc(q.o[k])}</b> : ${esc(q.eo[k])}</li>`).join("")}</ul>` : "";
  const ek = ok ? "" : errorKind(q);
  $("#pFb").innerHTML = `<div class="fb${ok ? "" : " no"}"><h4>${ok ? "Bonne réponse" : "Raté"}${tags}</h4><p><b>Réponse correcte : ${q.type === "signpick" ? esc(q.o[q.a]) + " (" + esc(SIGNBY[q.o[q.a]] ? SIGNBY[q.o[q.a]].name : "") + ")" : esc(q.o[q.a])}.</b> ${esc(q.e)}</p>${why ? `<p class="small">Pourquoi pas les autres :</p>${why}` : ""}<p class="ref">${esc(refLine(q))}</p>${ek ? `<p class="ek">${esc(ek)}</p>` : ""}${!ok && CHS[q.ch] ? `<button class="linkb" data-ch="${q.ch}" data-keep="1">Revoir la leçon : ${esc(CHS[q.ch].title)}</button>` : ""}</div>`;
  $("#pNext").innerHTML = `<button class="btn" id="nextB">${G.i + 1 < G.list.length ? "Question suivante" : "Voir le résultat"}</button>`;
  $("#nextB").focus({ preventScroll: true }); $("#pFb").scrollIntoView({ block: "nearest" });
  checkBadges();
}
function nextQ() { G.i++; if (G.i < G.list.length) ask(); else finish(); }
function recapHTML(miss) {
  return miss.length ? `<div class="recap"><h3>Correction</h3>${miss.map(it => `<div class="it">${it.q.type === "sign" ? `<span class="recsign">${signSVG(it.q.sign)}</span>` : ""}<strong>${esc(it.q.q)}</strong>${it.q.g ? '<span class="tag grave">Faute grave</span>' : ""}<p>Bonne réponse : ${esc(it.q.type === "signpick" ? it.q.o[it.q.a] + " (" + (SIGNBY[it.q.o[it.q.a]] || {}).name + ")" : it.q.o[it.q.a])}</p><p class="small">${esc(it.q.e)}</p><p class="small">${esc(refLine(it.q))}</p></div>`).join("")}</div>` : "";
}
function finish() {
  clearInterval(tick); $("#pBar").style.width = "100%";
  const good = G.list.filter((it, k) => G.ans[k] === it.q.a).length, n = G.list.length;
  const miss = G.list.filter((it, k) => G.ans[k] !== it.q.a);
  const byCh = {}; miss.forEach(it => byCh[it.q.ch] = (byCh[it.q.ch] || 0) + 1);
  const weak = Object.entries(byCh).sort((a, b) => b[1] - a[1]).map(([c, k]) => `<li><button class="linkb" data-ch="${c}">${esc(CHS[c].title)}</button> (${k})</li>`).join("");
  let h = "";
  if (G.mode === "defi") {
    const m = G.module, prev = S.best[m.id] || 0; if (good > prev) S.best[m.id] = good;
    const st = stars(good, n);
    h = `<div class="score">${good}<small>/${n}</small></div><div class="stars">${[0, 1, 2].map(k => k < st ? "★" : '<span class="off">★</span>').join("")}</div><div class="verdict">${st === 3 ? "Sans faute" : st ? "Module réussi" : "Pas encore, il faut 80 %"}</div><p class="small">${st ? "Le module suivant est ouvert." : "Revois les chapitres concernés, puis retente."}</p>`;
  } else if (G.mode === "exam") {
    let fn = 0, fg = 0; miss.forEach(it => { if (it.q.g) fg++; else fn++; });
    const pts = Math.max(0, EXAM.maxPoints - fn * EXAM.penaltySimple - fg * EXAM.penaltyGrave), ok = pts >= EXAM.passMark && fg <= EXAM.maxGraves;
    S.exams.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), d: Date.now(), pts, ok, fn, fg });
    h = `<div class="score">${pts}<small>/${EXAM.maxPoints}</small></div><div class="verdict ${ok ? "ok" : "no"}">${ok ? "Examen réussi" : "Examen raté"}</div><p class="small">${plural(fn, "faute")} simple${fn > 1 ? "s" : ""} (−${EXAM.penaltySimple}), ${plural(fg, "faute")} grave${fg > 1 ? "s" : ""} (−${EXAM.penaltyGrave}). Réussite : ${EXAM.passMark} points et au plus ${EXAM.maxGraves} faute grave.</p>`;
  } else if (G.mode === "level") {
    const byMod = {}; G.list.forEach((it, k) => { const m = it.q.mod; byMod[m] = byMod[m] || [0, 0]; byMod[m][1]++; if (G.ans[k] === it.q.a) byMod[m][0]++; });
    S.levelTest = { d: Date.now(), score: good, n, byMod };
    const rows = MODS.filter(m => byMod[m.id]).map(m => { const [g, t] = byMod[m.id]; return `<tr><td>${m.n}. ${esc(m.name)}</td><td class="num">${g}/${t}</td></tr>`; }).join("");
    const startAt = MODS.find(m => byMod[m.id] && byMod[m.id][0] / byMod[m.id][1] < .8);
    h = `<div class="score">${good}<small>/${n}</small></div><div class="verdict">Ton point de départ</div><div class="scroll"><table class="tbl"><thead><tr><th>Module</th><th>Score</th></tr></thead><tbody>${rows}</tbody></table></div><p class="small">${startAt ? `Commence par le module ${startAt.n} : ${esc(startAt.name)}.` : "Tous les modules testés dépassent 80 %. Passe au défi de chaque module."}</p>`;
  } else {
    if (G.mode === "daily") S.daily[today()] = good;
    h = `<div class="score">${good}<small>/${n}</small></div><div class="verdict">${G.mode === "daily" ? "Défi du jour terminé" : good === n ? "Sans faute" : "Séance terminée"}</div>`;
  }
  save(); checkBadges();
  $("#rBody").innerHTML = h + (weak ? `<div class="recap"><h3>Chapitres à revoir</h3><ul class="blist">${weak}</ul></div>` : "") + `<div class="next c">${G.mode === "defi" ? '<button class="btn" data-act="defi">Rejouer</button>' : ""}${G.mode === "exam" ? '<button class="btn red" data-act="exam">Nouvel examen</button>' : ""}${["session", "errors", "daily", "practice"].includes(G.mode) && dueList().length ? '<button class="btn" data-act="session">Continuer à réviser</button>' : ""}<button class="btn alt" data-act="tohome">Carte</button><button class="btn alt" data-act="todash">Tableau de bord</button></div>` + recapHTML(miss);
  show("result");
}

/* ---------- composition des séances ---------- */
const QUOTA = { m1: 3, m2: 13, m3: 10, m4: 5, m5: 4, m6: 3, m7: 3, m8: 3, m9: 2, m10: 2, m11: 1, m12: 1, m13: 0 };
function stratified(total, pool, signMax) {
  const out = [], used = new Set();
  const byMod = {}; pool.forEach(q => (byMod[q.mod] = byMod[q.mod] || []).push(q));
  for (const m of MODS) {
    let list = shuffle(byMod[m.id] || []);
    if (m.id === "m2") { const signs = list.filter(q => q.type === "sign" || q.type === "signpick").slice(0, signMax); const rest = list.filter(q => q.type !== "sign" && q.type !== "signpick"); list = shuffle([...rest, ...signs]); }
    list.slice(0, QUOTA[m.id] || 0).forEach(q => { out.push(q); used.add(q.id); });
  }
  for (const q of shuffle(pool)) { if (out.length >= total) break; if (!used.has(q.id)) { out.push(q); used.add(q.id); } }
  return shuffle(out.slice(0, total));
}
function seeded(seed) { let x = 0; for (const c of seed) x = (x * 31 + c.charCodeAt(0)) >>> 0; return () => { x = (x * 1664525 + 1013904223) >>> 0; return x / 4294967296; }; }
function startSession() {
  const due = shuffle(dueList()).slice(0, 12);
  const c = nextChapter(); const fresh = c ? shuffle(qsOfCh(c.id).filter(q => !S.q[q.id])).slice(0, 15 - due.length) : [];
  let list = [...due, ...fresh];
  if (list.length < 10) list = [...list, ...shuffle(Q.filter(q => usable(q) && !list.includes(q) && (!S.q[q.id] || S.q[q.id].box < MASTER_BOX))).slice(0, 15 - list.length)];
  start("session", shuffle(list), "Séance de révision");
}
function startDaily() {
  const r = seeded(today()); const pool = Q.filter(active).sort((a, b) => a.id < b.id ? -1 : 1);
  const pick = []; const used = new Set(); while (pick.length < 10 && used.size < pool.length) { const q = pool[Math.floor(r() * pool.length)]; if (!used.has(q.id)) { used.add(q.id); pick.push(q); } }
  start("daily", pick, "Défi du jour");
}

/* ---------- badges ---------- */
const BADGES = [
  ["premier-pas", "Premier pas", "Répondre à une première question", s => Object.keys(s.q).length >= 1],
  ["cent", "Cent réponses", "Répondre à 100 questions", s => Object.values(s.q).reduce((a, r) => a + r.n, 0) >= 100],
  ["cinq-cents", "Cinq cents réponses", "Répondre à 500 questions", s => Object.values(s.q).reduce((a, r) => a + r.n, 0) >= 500],
  ["serie-10", "Série de 10", "10 bonnes réponses d’affilée", s => s.bestStreak >= 10],
  ["serie-30", "Série de 30", "30 bonnes réponses d’affilée", s => s.bestStreak >= 30],
  ["trois-jours", "Trois jours de suite", "Réviser 3 jours d’affilée", () => streakDays() >= 3],
  ["semaine", "Une semaine pleine", "Réviser 7 jours d’affilée", () => streakDays() >= 7],
  ["lecteur", "Lecteur assidu", "Lire 10 chapitres jusqu’au bout", s => Object.keys(s.read).length >= 10],
  ["module", "Premier module", "Réussir un défi de module", () => MODS.some(m => modHasQ(m) && stars(S.best[m.id] || 0, defiSize(m)) > 0)],
  ["panneaux", "Œil de lynx", "Maîtriser 50 panneaux", s => Object.keys(s.q).filter(id => id.startsWith("sign-") && s.q[id].box >= MASTER_BOX).length >= 50],
  ["niveau", "Point de départ", "Faire le test de niveau", s => !!s.levelTest],
  ["examen", "Examen réussi", "Réussir un examen blanc", s => s.exams.some(e => e.ok)],
  ["trois-examens", "Prêt pour le centre", "Réussir 3 examens blancs de suite", s => s.exams.length >= 3 && s.exams.slice(-3).every(e => e.ok)],
  ["quotidien", "Fidèle au rendez-vous", "Terminer 5 défis du jour", s => Object.keys(s.daily).length >= 5],
];
function checkBadges() {
  let added = null;
  for (const [id, name, , test] of BADGES) if (!S.badges[id] && test(S)) { S.badges[id] = Date.now(); added = name; }
  if (added) { save(); toast(`Badge obtenu : ${added}`); }
}

/* ---------- tableau de bord ---------- */
function renderDash() {
  const lv = level(), all = Object.values(S.q), answers = all.reduce((a, r) => a + r.n, 0), oks = all.reduce((a, r) => a + r.ok, 0), ms = all.reduce((a, r) => a + r.t, 0);
  const chs = Object.values(CHS), cnt = { nouveau: 0, encours: 0, revoir: 0, maitrise: 0, lu: 0 }; chs.forEach(c => cnt[chStatus(c)]++);
  const recur = Object.entries(S.q).filter(([id, r]) => r.wn >= 2 && QBY[id] && usable(QBY[id])).sort((a, b) => b[1].wn - a[1].wn).slice(0, 5);
  const lastWrong = Object.entries(S.q).filter(([id, r]) => r.wrong && QBY[id] && usable(QBY[id])).sort((a, b) => b[1].last - a[1].last).slice(0, 5);
  const weakCh = chs.map(c => ({ c, n: qsOfCh(c.id).filter(q => S.q[q.id] && S.q[q.id].wrong).length })).filter(x => x.n >= 3).sort((a, b) => b.n - a.n);
  const dToday = S.days[today()] || 0, wk = weekCount(), r = recommendation(), last = S.exams[S.exams.length - 1];
  const bar = (v, max) => `<div class="meter"><i style-w="${Math.min(100, pct(v / Math.max(1, max)))}"></i></div>`;
  $("#dBody").innerHTML = `
  <div class="card"><h3>Prochaine séance</h3><p>${esc(r.text)}</p><button class="btn" data-act="${esc(r.act)}">${esc(r.label)}</button></div>
  <div class="kpis">
   <div class="kpi"><span class="kv">${pct(lv.o)} %</span><span class="kl">Maîtrise générale</span>${bar(lv.o, 1)}</div>
   <div class="kpi"><span class="kv">${pct(theoryRead())} %</span><span class="kl">Théorie étudiée</span>${bar(theoryRead(), 1)}</div>
   <div class="kpi"><span class="kv">${esc(lv.name)}</span><span class="kl">Niveau ${lv.idx} sur 5</span></div>
   <div class="kpi"><span class="kv">${last ? last.pts + "/" + EXAM.maxPoints : "Aucun"}</span><span class="kl">Dernier examen blanc${last ? (last.ok ? ", réussi" : ", raté") : ""}</span></div>
  </div>
  <div class="card"><h3>Objectifs</h3><p>Aujourd’hui : ${Math.min(dToday, S.settings.goal)}/${S.settings.goal} questions</p>${bar(dToday, S.settings.goal)}<p>Cette semaine : ${Math.min(wk, WEEK_GOAL())}/${WEEK_GOAL()} questions</p>${bar(wk, WEEK_GOAL())}<p class="small">${streakDays()} jour${streakDays() > 1 ? "s" : ""} de révision d’affilée. Défi du jour : ${S.daily[today()] !== undefined ? "fait" : "à faire"}.</p></div>
  <div class="card"><h3>Chapitres</h3><div class="scroll"><table class="tbl"><tbody><tr><td>Maîtrisés</td><td class="num">${cnt.maitrise}</td></tr><tr><td>En cours</td><td class="num">${cnt.encours}</td></tr><tr><td>À revoir</td><td class="num">${cnt.revoir}</td></tr><tr><td>Non commencés</td><td class="num">${cnt.nouveau}</td></tr></tbody></table></div>
   ${MODS.filter(modHasQ).map(m => { const mm = mastery(qsOfMod(m.id)) || 0; return `<button class="modrow" data-mod="${m.id}"><span>${m.n}. ${esc(m.name)}</span><span class="num">${pct(mm)} %</span>${bar(mm, 1)}</button>`; }).join("")}</div>
  ${weakCh.length ? `<div class="card"><h3>Notions mal comprises</h3><p class="small">Au moins 3 questions en erreur dans le même chapitre.</p>${weakCh.map(x => `<button class="linkb" data-ch="${x.c.id}">${esc(x.c.title)} (${x.n})</button>`).join("<br>")}</div>` : ""}
  ${recur.length ? `<div class="card"><h3>Erreurs récurrentes</h3>${recur.map(([id, r]) => `<p><b>${esc(QBY[id].q)}</b><span class="small"> ratée ${r.wn} fois. ${esc(QBY[id].o[QBY[id].a].length < 90 && QBY[id].type !== "signpick" ? "Réponse : " + QBY[id].o[QBY[id].a] : "")}</span></p>`).join("")}<button class="btn" data-act="errors">Retravailler mes erreurs</button></div>` : ""}
  ${lastWrong.length ? `<div class="card"><h3>Dernières erreurs</h3>${lastWrong.map(([id]) => `<p>${esc(QBY[id].q)}<span class="small"> · <button class="linkb inl" data-ch="${QBY[id].ch}">${esc(CHS[QBY[id].ch].title)}</button></span></p>`).join("")}</div>` : ""}
  <div class="card"><h3>Statistiques</h3><div class="scroll"><table class="tbl"><tbody><tr><td>Réponses données</td><td class="num">${answers}</td></tr><tr><td>Taux de réussite</td><td class="num">${answers ? pct(oks / answers) : 0} %</td></tr><tr><td>Temps moyen par réponse</td><td class="num">${answers ? (ms / answers / 1000).toFixed(1).replace(".", ",") : 0} s</td></tr><tr><td>Questions maîtrisées</td><td class="num">${all.filter(r => r.box >= MASTER_BOX).length} / ${Q.filter(active).length}</td></tr><tr><td>Record de série</td><td class="num">${S.bestStreak}</td></tr><tr><td>XP</td><td class="num">${S.xp}</td></tr></tbody></table></div></div>
  ${S.exams.length ? `<div class="card"><h3>Examens blancs</h3><div class="scroll"><table class="tbl"><thead><tr><th>Date</th><th>Points</th><th>Fautes graves</th><th>Résultat</th></tr></thead><tbody>${S.exams.slice().reverse().slice(0, 10).map(e => `<tr><td>${new Date(e.d).toLocaleDateString("fr-BE")}</td><td class="num">${e.pts}/${EXAM.maxPoints}</td><td class="num">${e.fg}</td><td>${e.ok ? "Réussi" : "Raté"}</td></tr>`).join("")}</tbody></table></div></div>` : ""}
  <div class="card"><h3>Badges</h3><div class="badges">${BADGES.map(([id, name, desc]) => `<div class="bdg ${S.badges[id] ? "got" : ""}"><span class="bico"></span><strong>${esc(name)}</strong><span class="small">${esc(desc)}</span></div>`).join("")}</div></div>`;
  document.querySelectorAll("#dBody .meter i").forEach(i => i.style.width = i.getAttribute("style-w") + "%");
}

/* ---------- fenêtres ---------- */
let mAct = null, mPrev = null;
function confirmBox(t, p, yes, fn) { mPrev = document.activeElement; $("#mT").textContent = t; $("#mP").textContent = p; $("#mYes").textContent = yes; mAct = fn; $("#modal").classList.add("on"); $("#mNo").focus(); }
function closeBox() { $("#modal").classList.remove("on"); mAct = null; if (mPrev && mPrev.focus) mPrev.focus(); }
let toastT = null;
function toast(text, btnText, fn) {
  $("#toastTx").textContent = text; const b = $("#toastBtn");
  b.classList.toggle("hidden", !btnText); b.textContent = btnText || ""; b.onclick = fn || null;
  $("#toast").classList.remove("hidden"); clearTimeout(toastT);
  if (!btnText) toastT = setTimeout(() => $("#toast").classList.add("hidden"), 3500);
}

/* ---------- réglages ---------- */
function renderSettings() {
  $("#regSel").value = S.settings.region; $("#goalSel").value = String(S.settings.goal);
}
function exportFile() {
  const blob = new Blob([JSON.stringify({ app: "route-du-permis", exported: new Date().toISOString(), state: S }, null, 1)], { type: "application/json" });
  const a = el("a"); a.href = URL.createObjectURL(blob); a.download = `route-du-permis-${today()}.json`;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  $("#bkMsg").textContent = "Fichier exporté."; $("#bkMsg").className = "msg okm";
}
async function importFile(f) {
  const m = $("#bkMsg");
  try {
    if (f.size > 3e6) throw new Error("trop gros");
    const j = JSON.parse(await f.text());
    const inc = clean(j.state || j, new Set(Q.map(x => x.id)), MODS.map(x => x.id), new Set(Object.keys(CHS)));
    S = merge(S, inc); save(); renderSettings();
    m.textContent = "Progression importée et fusionnée avec celle de cet appareil."; m.className = "msg okm";
  } catch (e) { m.textContent = "Ce fichier n’est pas une sauvegarde de Route du permis."; m.className = "msg err"; }
}
let syncing = false, lastSync = 0;
async function syncNow() {
  if (!sync.enabled() || syncing || !navigator.onLine) return;
  const s = await sync.session(); if (!s) return;
  syncing = true;
  try {
    const remote = await sync.pull();
    if (remote) S = merge(S, clean(remote, new Set(Q.map(x => x.id)), MODS.map(x => x.id), new Set(Object.keys(CHS))));
    S.dirty = false; await store.save(S); await sync.push(S); lastSync = Date.now();
    if (cur === "home") renderHome(); if (cur === "settings") renderSync(); if (cur === "dash") renderDash();
  } catch (e) { }
  syncing = false;
}
async function renderSync() {
  const box = $("#syncBox");
  renderPush();
  if (!sync.enabled()) { box.innerHTML = `<div class="card"><p>La synchronisation n’est pas configurée. Ta progression reste enregistrée sur cet appareil.</p></div>`; return; }
  const s = await sync.session();
  if (s) box.innerHTML = `<div class="card"><p>Connecté : <strong>${esc(s.user.email || "")}</strong>. ${lastSync ? "Dernière synchronisation à " + new Date(lastSync).toLocaleTimeString("fr-BE", { hour: "2-digit", minute: "2-digit" }) + "." : "Synchronisation en attente."}</p><div class="row"><button class="btn" data-act="syncnow">Synchroniser maintenant</button><button class="btn alt" data-act="signout">Se déconnecter</button></div></div>`;
  else box.innerHTML = `<form class="card" id="authForm" novalidate><p>Crée un compte pour retrouver ta progression sur tous tes appareils.</p>
    <div class="field"><label for="em">Adresse e-mail</label><input id="em" type="email" autocomplete="email" required inputmode="email"></div>
    <div class="field"><label for="pw">Mot de passe (8 caractères minimum)</label><input id="pw" type="password" autocomplete="current-password" minlength="8" required></div>
    <p class="msg" id="authMsg" aria-live="polite"></p>
    <div class="row"><button class="btn" type="submit" data-a="in">Se connecter</button><button class="btn alt" type="submit" data-a="up">Créer un compte</button></div></form>`;
}
async function onAuth(e) {
  e.preventDefault();
  const act = e.submitter ? e.submitter.dataset.a : "in", m = $("#authMsg");
  const email = $("#em").value.trim(), pw = $("#pw").value;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { m.textContent = "Adresse e-mail invalide."; m.className = "msg err"; return; }
  if (pw.length < 8) { m.textContent = "Le mot de passe doit faire au moins 8 caractères."; m.className = "msg err"; return; }
  if (!navigator.onLine) { m.textContent = "Pas de connexion. Réessaie quand tu es en ligne."; m.className = "msg err"; return; }
  m.textContent = act === "up" ? "Création du compte…" : "Connexion…"; m.className = "msg";
  try {
    if (act === "up") { const needConfirm = await sync.signUp(email, pw); if (needConfirm) { m.textContent = "Compte créé. Ouvre l’e-mail de confirmation, puis reviens ici pour te connecter."; m.className = "msg okm"; return; } }
    else await sync.signIn(email, pw);
    await syncNow(); renderSync(); toast("Connecté. Progression synchronisée.");
  } catch (err) {
    const t = String(err && err.message || "");
    m.textContent = /Invalid login/i.test(t) ? "E-mail ou mot de passe incorrect." : /confirm/i.test(t) ? "Adresse pas encore confirmée. Ouvre l’e-mail de confirmation." : /rate|many/i.test(t) ? "Trop de tentatives. Attends quelques minutes." : "Échec. Vérifie ta connexion et réessaie.";
    m.className = "msg err";
  }
}
async function renderPush() {
  const box = $("#pushBox"); if (!box) return;
  const hours = [...Array(24)].map((_, h) => `<option value="${h}">${String(h).padStart(2, "0")} h 00</option>`).join("");
  if (!push.supported() && !(push.isIOS() && !push.standalone())) { box.innerHTML = "<p>Ce navigateur ne permet pas les notifications.</p>"; return; }
  if (push.isIOS() && !push.standalone()) { box.innerHTML = "<p>Sur iPhone, les rappels ne fonctionnent que dans l’application installée sur l’écran d’accueil (iOS 16.4 ou plus récent). Installe-la d’abord, puis reviens ici.</p>"; return; }
  if (!sync.enabled() || !(await sync.session())) { box.innerHTML = "<p>Connecte-toi à ton compte (plus haut) pour activer les rappels : c’est le serveur qui les envoie, même application fermée.</p>"; return; }
  const sub = await push.current().catch(() => null);
  box.innerHTML = `<p>${sub ? "Rappels activés sur cet appareil." : "Reçois un rappel chaque jour si tu n’as pas encore atteint ton objectif."} Aucun rappel n’est envoyé les jours où ton objectif est atteint.</p>
   <div class="field"><label for="pushHour">Heure du rappel</label><select id="pushHour">${hours}</select></div>
   <div class="row"><button class="btn" data-act="pushon">${sub ? "Enregistrer l’heure" : "Activer les rappels"}</button>${sub ? '<button class="btn alt" data-act="pushoff">Désactiver</button>' : ""}</div><p class="msg" id="pushMsg" aria-live="polite"></p>`;
  $("#pushHour").value = String(S.settings.pushHour ?? 19);
}
async function pushOn() {
  const m = $("#pushMsg"), h = +$("#pushHour").value; S.settings.pushHour = h; save();
  m.textContent = "Activation…"; m.className = "msg";
  try { await push.enable(h); m.textContent = `Rappels activés à ${String(h).padStart(2, "0")} h 00.`; m.className = "msg okm"; setTimeout(renderPush, 1200); }
  catch (e) { m.textContent = String(e.message) === "refus" ? "Notifications refusées. Autorise-les dans les réglages du téléphone pour cette application." : String(e.message) === "compte" ? "Connecte-toi d’abord à ton compte." : "Activation impossible. Vérifie ta connexion et réessaie."; m.className = "msg err"; }
}
function initSync() {
  if (!sync.enabled()) return;
  syncNow(); addEventListener("online", syncNow);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") syncNow(); });
}

/* ---------- installation et mises à jour ---------- */
let deferredPrompt = null;
addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferredPrompt = e; $("#installBtn").classList.remove("hidden"); });
if ("serviceWorker" in navigator) {
  addEventListener("load", async () => {
    try {
      const reg = await navigator.serviceWorker.register("sw.js");
      const offer = w => toast("Nouvelle version disponible.", "Mettre à jour", () => w.postMessage("skipWaiting"));
      if (reg.waiting && navigator.serviceWorker.controller) offer(reg.waiting);
      reg.addEventListener("updatefound", () => { const w = reg.installing; w && w.addEventListener("statechange", () => { if (w.state === "installed" && navigator.serviceWorker.controller) offer(w); }); });
      const hadController = !!navigator.serviceWorker.controller; let reloaded = false;
      navigator.serviceWorker.addEventListener("controllerchange", () => { if (reloaded || !hadController) return; reloaded = true; location.reload(); });
      setInterval(() => reg.update().catch(() => { }), 3600e3);
    } catch (e) { }
  });
}

/* ---------- événements ---------- */
function act(a) {
  if (a === "session") startSession();
  else if (a === "daily") startDaily();
  else if (a === "exam") { if (examOpen()) start("exam", stratified(EXAM.questions, Q.filter(active), 10), "Examen blanc"); }
  else if (a === "leveltest") start("level", stratified(30, Q.filter(active), 6), "Test de niveau");
  else if (a === "errors") start("errors", shuffle(wrongIds(S).map(id => QBY[id]).filter(q => q && usable(q))).slice(0, 15), "Atelier des erreurs");
  else if (a === "defi") { const m = curMod; start("defi", shuffle(qsOfMod(m.id)).slice(0, 10), `Défi : ${m.name}`, { module: m }); }
  else if (a === "practice") { const c = curCh; const qs = qsOfCh(c.id); const pri = shuffle(qs.filter(q => !S.q[q.id] || S.q[q.id].wrong)); start("practice", [...pri, ...shuffle(qs.filter(q => !pri.includes(q)))].slice(0, 8), c.title); }
  else if (a === "backmod") openModule(curCh.mod);
  else if (a.startsWith("chapter:")) openChapter(a.slice(8));
  else if (a === "tohome") go("home");
  else if (a === "todash") go("dash");
  else if (a === "syncnow") syncNow().then(() => toast(lastSync ? "Synchronisé." : "Synchronisation impossible pour l’instant."));
  else if (a === "signout") push.disable().catch(() => {}).then(() => sync.signOut()).then(renderSync);
  else if (a === "pushon") pushOn();
  else if (a === "pushoff") push.disable().then(() => { toast("Rappels désactivés."); renderPush(); }).catch(() => toast("Désactivation impossible pour l’instant."));
}
document.addEventListener("click", e => {
  const a = e.target.closest("a[data-sec]"); if (a) { e.preventDefault(); const t = document.getElementById("s-" + a.dataset.sec); if (t) t.scrollIntoView({ behavior: "smooth" }); return; }
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.tab) go(b.dataset.tab);
  else if (b.dataset.mod) openModule(b.dataset.mod);
  else if (b.dataset.exam) { if (examOpen()) act("exam"); else toast("Réussis d’abord le défi de chaque module."); }
  else if (b.dataset.ch) { if (b.dataset.keep && G) clearInterval(tick); openChapter(b.dataset.ch, b.dataset.sec !== undefined ? "s-" + b.dataset.sec : null); }
  else if (b.dataset.act) act(b.dataset.act);
  else if (b.dataset.j !== undefined) answer(+b.dataset.j);
  else if (b.id === "nextB") nextQ();
  else if (b.id === "expBtn") exportFile();
  else if (b.id === "installBtn" && deferredPrompt) { deferredPrompt.prompt(); deferredPrompt = null; b.classList.add("hidden"); }
  else if (b.id === "backBtn") { if (cur === "lesson" && curCh) openModule(curCh.mod); else go("home"); }
  else if (b.id === "quit") confirmBox("Quitter la partie ?", "Les réponses déjà données restent enregistrées dans ta progression, mais le score de cette partie sera perdu.", "Quitter", () => { clearInterval(tick); go("home"); });
  else if (b.id === "resetBtn") confirmBox("Tout remettre à zéro ?", "Toute ta progression sera effacée sur cet appareil. Exporte d’abord une sauvegarde si tu veux pouvoir revenir en arrière.", "Effacer", () => { S = blank(); save(); renderSettings(); go("home"); });
  else if (b.id === "mYes") { const f = mAct; closeBox(); f && f(); }
  else if (b.id === "mNo") closeBox();
});
document.addEventListener("submit", e => { if (e.target.id === "authForm") onAuth(e); });
document.addEventListener("change", e => {
  if (e.target.id === "impFile") { const f = e.target.files[0]; if (f) importFile(f); e.target.value = ""; }
  if (e.target.id === "regSel") { S.settings.region = e.target.value; save(); toast("Région enregistrée."); }
  if (e.target.id === "goalSel") { S.settings.goal = +e.target.value; save(); toast("Objectif enregistré."); }
});
let searchT = null;
document.addEventListener("input", e => { if (e.target.id === "libSearch") { clearTimeout(searchT); searchT = setTimeout(() => renderSearch(e.target.value), 150); } });
document.addEventListener("keydown", e => {
  if ($("#modal").classList.contains("on")) {
    if (e.key === "Escape") closeBox();
    if (e.key === "Tab") { const f = [$("#mYes"), $("#mNo")], i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus(); }
    return;
  }
  if (cur !== "play" || !G) return;
  const k = e.key.toLowerCase(), idx = { a: 0, b: 1, c: 2, "1": 0, "2": 1, "3": 2 }[k];
  if (idx !== undefined && G.ans[G.i] === undefined && idx < G.list[G.i].ord.length) { e.preventDefault(); answer(idx); }
  else if (e.key === "Enter" && $("#nextB") && document.activeElement !== $("#nextB")) { e.preventDefault(); nextQ(); }
});
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") store.save(S); });

boot().catch(() => { document.body.innerHTML = '<div class="wrap band"><h1>Chargement impossible</h1><p>Le contenu n’a pas pu être chargé. Vérifie ta connexion pour la première ouverture, puis rouvre l’application.</p></div>'; });

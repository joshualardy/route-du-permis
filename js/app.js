import { APP_VERSION } from "./config.js";
import * as store from "./store.js";
import { blank, clean, merge, wrongIds } from "./progress.js";
import * as sync from "./sync.js";

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const starStr = n => "★".repeat(n) + "☆".repeat(3 - n);
const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

let THEMES = [], Q = [], QBY = {}, EXAM = null, SRC = {};
let S = blank();

/* ---------- chargement ---------- */
async function boot() {
  const [t, q, e, src] = await Promise.all(["content/themes.json", "content/questions.json", "config/exam.json", "content/sources.json"].map(u => fetch(u).then(r => { if (!r.ok) throw new Error(u); return r.json(); })));
  THEMES = t.themes; EXAM = e; SRC = src.sources;
  Q = q.questions; QBY = Object.fromEntries(Q.map(x => [x.id, x]));
  S = clean(await store.load(), new Set(Q.map(x => x.id)), THEMES.map(x => x.id));
  store.persist();
  $("#about").textContent = `Version ${APP_VERSION}. Contenu vérifié le ${src.checked} sur le texte consolidé du Code de la route. ${Q.filter(x => x.status === "verifie").length} questions actives sourcées, ${Q.filter(x => x.status === "conseil").length} conseils hors examen, ${Q.filter(x => x.status === "a_verifier").length} questions en attente de vérification.`;
  renderHome();
  initSync();
}

/* ---------- sauvegarde ---------- */
let saveT = null;
function save() {
  S.updated = Date.now(); S.dirty = true;
  store.save(S);
  clearTimeout(saveT); saveT = setTimeout(syncNow, 2500);
}

/* ---------- règles de jeu ---------- */
const active = q => q.status === "verifie";
const inDefi = q => q.status === "verifie" || q.status === "conseil";
const stars = (n, total) => { const p = n / total; return p >= 1 ? 3 : p >= .9 ? 2 : p >= .8 ? 1 : 0; };
const defiSize = id => Math.min(10, Q.filter(q => q.theme === id && inDefi(q)).length);
const passed = id => stars(S.best[id] || 0, defiSize(id)) > 0;
const unlocked = i => i === 0 || passed(THEMES[i - 1].id);
const examOpen = () => THEMES.every(t => passed(t.id));

function show(id) { document.querySelectorAll(".screen").forEach(s => s.classList.toggle("on", s.id === id)); window.scrollTo(0, 0); }

/* ---------- carte ---------- */
const ROW = 128, XS = [.5, .74, .5, .26];
const CAR = '<svg viewBox="0 0 40 40" aria-hidden="true"><rect x="11" y="4" width="18" height="32" rx="6" fill="#d7262e" stroke="#fff" stroke-width="2"/><rect x="14" y="10" width="12" height="7" rx="2" fill="#bcd3f5"/><rect x="14" y="24" width="12" height="5" rx="2" fill="#bcd3f5"/><rect x="13" y="4" width="4" height="2" fill="#f6c500"/><rect x="23" y="4" width="4" height="2" fill="#f6c500"/></svg>';
let mapRO = null;
function renderMap() {
  const m = $("#map"), n = THEMES.length + 1, H = n * ROW + 40; m.style.height = H + "px"; m.textContent = "";
  const pts = [...Array(n)].map((_, i) => ({ x: XS[i % 4], y: 40 + i * ROW + ROW / 2 - 20 }));
  let cur = THEMES.findIndex((t, i) => unlocked(i) && !passed(t.id)); if (cur < 0) cur = THEMES.length;
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); svg.setAttribute("aria-hidden", "true"); m.appendChild(svg);
  const place = (node, p) => { node.style.left = p.x * 100 + "%"; node.style.top = p.y + "px"; };
  const label = (p, title, sub, isStars) => {
    const l = el("div", "lab"); l.style.top = p.y + "px";
    if (p.x > .5) { l.classList.add("r"); l.style.right = `calc(${(1 - p.x) * 100}% + 52px)`; } else l.style.left = `calc(${p.x * 100}% + 52px)`;
    l.appendChild(el("strong", null, title)); l.appendChild(el("span", isStars ? "st" : null, sub)); m.appendChild(l);
  };
  THEMES.forEach((t, i) => {
    const p = pts[i], b = S.best[t.id] || 0, st = stars(b, defiSize(t.id)), lk = !unlocked(i);
    const node = el("button", "node" + (st ? " done" : "") + (lk ? " lock" : "") + (i === cur ? " cur" : ""), lk ? "·" : String(i + 1));
    node.dataset.t = i; node.setAttribute("aria-label", `Étape ${i + 1}, ${t.name}${lk ? ", verrouillée" : ""}`); place(node, p); m.appendChild(node);
    label(p, t.name, lk ? "Verrouillée" : st ? starStr(st) : b ? `Meilleur score ${b}/${defiSize(t.id)}` : "À faire", !!st && !lk);
  });
  const p = pts[n - 1], eo = examOpen();
  const ex = el("button", "node exam" + (eo ? "" : " lock") + (cur === THEMES.length ? " cur" : "")); ex.dataset.exam = "1";
  ex.setAttribute("aria-label", "Examen blanc" + (eo ? "" : ", verrouillé")); ex.appendChild(el("span", null, "Examen")); place(ex, p); m.appendChild(ex);
  const lp = { x: p.x, y: p.y }; const l = el("div", "lab"); l.style.top = lp.y + "px"; l.style.left = `calc(${p.x * 100}% + 56px)`;
  l.appendChild(el("strong", null, "Examen blanc")); l.appendChild(el("span", null, eo ? `${EXAM.questions} questions, ${EXAM.passMark} pour réussir` : "Termine les 8 étapes")); m.appendChild(l);
  const cp = pts[Math.min(cur, n - 1)], car = el("div", "car"); car.innerHTML = CAR; car.style.left = cp.x * 100 + "%"; car.style.top = (cp.y - 58) + "px"; m.appendChild(car);
  const draw = () => {
    const W = m.clientWidth; let d = `M${pts[0].x * W},0 L${pts[0].x * W},${pts[0].y}`;
    for (let i = 1; i < n; i++) { const a = pts[i - 1], b = pts[i], my = (a.y + b.y) / 2; d += ` C${a.x * W},${my} ${b.x * W},${my} ${b.x * W},${b.y}`; }
    d += ` L${pts[n - 1].x * W},${H}`;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.innerHTML = `<path d="${d}" fill="none" stroke="rgba(0,0,0,.25)" stroke-width="56" transform="translate(0,5)"/><path d="${d}" fill="none" stroke="#3a3f47" stroke-width="52" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="14 12" opacity=".9"/>`;
  };
  draw(); if (mapRO) mapRO.disconnect(); mapRO = new ResizeObserver(draw); mapRO.observe(m);
}

function renderHome() {
  const done = THEMES.filter(t => passed(t.id)).length, st = THEMES.reduce((s, t) => s + stars(S.best[t.id] || 0, defiSize(t.id)), 0);
  $("#stats").innerHTML = `<span class="stat"><b>${S.xp}</b>XP</span><span class="stat"><b>${done}/${THEMES.length}</b>étapes</span><span class="stat"><b>${st}/${THEMES.length * 3}</b>étoiles</span><span class="stat"><b>${S.bestStreak}</b>record de série</span>`;
  renderMap();
  const w = wrongIds(S).filter(id => inDefi(QBY[id])).length;
  $("#errCard").innerHTML = `<h3>Atelier des erreurs</h3><p>${w ? `${w} question${w > 1 ? "s" : ""} ratée${w > 1 ? "s" : ""} à retravailler. Une bonne réponse ici l’enlève de la liste.` : "Aucune erreur en attente. Chaque question ratée viendra se garer ici."}</p><button class="btn" id="errGo" ${w ? "" : "disabled"}>Réviser mes erreurs</button>`;
  const last = S.exams[S.exams.length - 1], nOk = S.exams.filter(e => e.ok).length;
  $("#examCard").innerHTML = `<h3>Examen blanc</h3><p>${examOpen() ? `${EXAM.questions} questions, ${EXAM.secondsPerQuestion} secondes par question. Faute normale : ${EXAM.penaltySimple} point. Faute grave : ${EXAM.penaltyGrave} points. Il faut ${EXAM.passMark}/${EXAM.maxPoints}, comme au centre d’examen de Bruxelles.` : "Il se débloque quand les 8 étapes sont réussies (80 % minimum à chaque défi)."}${last ? ` Dernier essai : ${last.pts}/${EXAM.maxPoints}, ${last.ok ? "réussi" : "raté"}. Examens réussis : ${nOk}.` : ""}</p><button class="btn red" id="exGo" ${examOpen() ? "" : "disabled"}>Passer l’examen</button>`;
}

/* ---------- leçon ---------- */
let curTheme = 0;
function openLesson(i) {
  curTheme = i; const t = THEMES[i];
  $("#lTitle").textContent = "Étape " + (i + 1); $("#lHead").textContent = t.name; $("#lSub").textContent = t.sub;
  $("#lRules").innerHTML = t.rules.map(r => `<li><span>${esc(r.text)}${r.status === "conseil" ? '<span class="tag conseil">Conseil</span>' : r.status === "a_verifier" ? '<span class="tag averif">À vérifier</span>' : ""}${r.refs.length ? `<span class="ref">${esc(r.refs.join(" · "))}</span>` : ""}</span></li>`).join("");
  $("#lGo").textContent = `Commencer le défi (${defiSize(t.id)} questions)`;
  show("lesson");
}

/* ---------- jeu ---------- */
let G = null, tick = null;
function refLine(q) {
  if (!q.refs.length) return q.status === "conseil" ? "Conseil de sécurité, hors examen." : "";
  const names = q.sources.map(s => SRC[s] ? SRC[s].title : s);
  return `Référence : ${q.refs.join(" · ")}. Source : ${names.join(" ; ")}.`;
}
function start(mode, list, title) {
  G = { mode, title, list: list.map(q => ({ q, ord: shuffle(q.o.map((_, k) => k)) })), i: 0, ans: [], t0: 0 };
  $("#pTitle").textContent = title; $("#tWrap").classList.toggle("hidden", mode !== "exam"); show("play"); ask();
}
function ask() {
  clearInterval(tick); const it = G.list[G.i], n = G.list.length;
  $("#pNum").textContent = (G.i + 1) + " / " + n; $("#pBar").style.width = (G.i / n * 100) + "%";
  $("#pQ").textContent = it.q.q; $("#pFb").innerHTML = ""; $("#pNext").innerHTML = "";
  $("#pOpts").innerHTML = it.ord.map((k, j) => `<button class="opt" data-j="${j}"><span class="k">${"ABC"[j]}</span><span>${esc(it.q.o[k])}</span></button>`).join("");
  G.t0 = Date.now();
  if (G.mode === "exam") {
    const T = EXAM.secondsPerQuestion * 1000, t0 = Date.now(); $("#tBar").style.width = "100%";
    tick = setInterval(() => { const left = Math.max(0, T - (Date.now() - t0)); $("#tBar").style.width = (left / T * 100) + "%"; if (!left) { clearInterval(tick); answer(-1); } }, 100);
  }
}
function answer(j) {
  const it = G.list[G.i]; if (G.ans[G.i] !== undefined) return;
  const pick = j < 0 ? -1 : it.ord[j], ok = pick === it.q.a; G.ans[G.i] = pick;
  const btns = [...document.querySelectorAll("#pOpts .opt")]; btns.forEach(b => b.disabled = true);
  const r = S.q[it.q.id] || { n: 0, ok: 0, last: 0, wrong: false, t: 0 };
  r.n++; r.last = Date.now(); r.t += Math.min(Date.now() - G.t0, 120000);
  if (ok) { r.ok++; S.xp += 10; S.streak++; S.bestStreak = Math.max(S.bestStreak, S.streak); if (G.mode === "errors") r.wrong = false; }
  else { S.streak = 0; r.wrong = true; }
  S.q[it.q.id] = r; save();
  if (G.mode === "exam") { clearInterval(tick); if (j >= 0) btns[j].classList.add("pick"); setTimeout(nextQ, 350); return; }
  btns.forEach((b, k) => { if (it.ord[k] === it.q.a) b.classList.add("good"); else if (k === j) b.classList.add("wrong"); });
  const tags = (it.q.g ? '<span class="tag grave">Faute grave à l’examen</span>' : "") + (it.q.status === "conseil" ? '<span class="tag conseil">Conseil</span>' : "");
  $("#pFb").innerHTML = `<div class="fb${ok ? "" : " no"}"><h4>${ok ? "Bonne réponse" : "Raté. La bonne réponse : " + esc(it.q.o[it.q.a])}${tags}</h4><p>${esc(it.q.e)}</p><p class="ref">${esc(refLine(it.q))}</p></div>`;
  $("#pNext").innerHTML = `<button class="btn" id="nextB">${G.i + 1 < G.list.length ? "Question suivante" : "Voir le résultat"}</button>`;
  $("#nextB").focus({ preventScroll: true }); $("#pFb").scrollIntoView({ block: "nearest" });
}
function nextQ() { G.i++; if (G.i < G.list.length) ask(); else finish(); }
function finish() {
  clearInterval(tick); $("#pBar").style.width = "100%";
  const good = G.list.filter((it, k) => G.ans[k] === it.q.a).length, n = G.list.length;
  const miss = G.list.filter((it, k) => G.ans[k] !== it.q.a);
  const recap = miss.length ? `<div class="recap"><h3>À revoir</h3>${miss.map(it => `<div class="it"><strong>${esc(it.q.q)}</strong>${it.q.g ? '<span class="tag grave">Faute grave</span>' : ""}<p>Bonne réponse : ${esc(it.q.o[it.q.a])}</p><p class="small">${esc(it.q.e)}</p><p class="small">${esc(refLine(it.q))}</p></div>`).join("")}</div>` : "";
  let h = "";
  if (G.mode === "theme") {
    const t = THEMES[curTheme], prev = S.best[t.id] || 0; if (good > prev) { S.best[t.id] = good; save(); }
    const st = stars(good, n), nextOpen = st && curTheme + 1 < THEMES.length;
    h = `<div class="score">${good}<small>/${n}</small></div><div class="stars">${[0, 1, 2].map(k => k < st ? "★" : '<span class="off">★</span>').join("")}</div>
    <div class="verdict">${st === 3 ? "Sans faute, bravo" : st ? "Étape réussie" : "Pas encore, il faut 80 %"}</div>
    <p class="small">${st ? (curTheme + 1 < THEMES.length ? "L’étape suivante est ouverte." : "Toutes les étapes sont faites. L’examen blanc t’attend.") : "Relis la leçon et retente. Tes erreurs t’attendent aussi dans l’atelier."}</p>
    <div class="next c">${nextOpen ? `<button class="btn" data-go="${curTheme + 1}">Étape suivante</button>` : ""}<button class="btn alt" data-retry>Rejouer</button><button class="btn alt" data-home>Carte</button></div>`;
  } else if (G.mode === "errors") {
    const left = wrongIds(S).filter(id => inDefi(QBY[id])).length;
    h = `<div class="score">${good}<small>/${n}</small></div><div class="verdict">${left ? left + " encore à revoir" : "Atelier vide, bien joué"}</div><div class="next c">${left ? '<button class="btn" id="errGo2">Continuer</button>' : ""}<button class="btn alt" data-home>Carte</button></div>`;
  } else {
    let fn = 0, fg = 0; G.list.forEach((it, k) => { if (G.ans[k] !== it.q.a) { if (it.q.g) fg++; else fn++; } });
    const pts = Math.max(0, EXAM.maxPoints - fn * EXAM.penaltySimple - fg * EXAM.penaltyGrave), ok = pts >= EXAM.passMark && fg <= EXAM.maxGraves;
    S.exams.push({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), d: Date.now(), pts, ok, fn, fg }); save();
    const byTheme = {}; miss.forEach(it => byTheme[it.q.theme] = (byTheme[it.q.theme] || 0) + 1);
    const weak = Object.entries(byTheme).sort((a, b) => b[1] - a[1]).map(([t, c]) => `${esc(THEMES.find(x => x.id === t).name)} (${c})`).join(", ");
    h = `<div class="score">${pts}<small>/${EXAM.maxPoints}</small></div><div class="verdict ${ok ? "ok" : "no"}">${ok ? "Examen réussi" : "Examen raté"}</div>
    <p class="small">${fn} faute${fn > 1 ? "s" : ""} normale${fn > 1 ? "s" : ""} (−${EXAM.penaltySimple}), ${fg} faute${fg > 1 ? "s" : ""} grave${fg > 1 ? "s" : ""} (−${EXAM.penaltyGrave}). Il faut ${EXAM.passMark} points et au plus ${EXAM.maxGraves} faute grave.${weak ? " Erreurs par thème : " + weak + "." : ""}</p>
    <div class="next c"><button class="btn red" id="exGo2">Nouvel examen</button><button class="btn alt" data-home>Carte</button></div>`;
  }
  $("#rBody").innerHTML = h + recap; show("result");
}
function startTheme(i) { curTheme = i; const t = THEMES[i]; start("theme", shuffle(Q.filter(q => q.theme === t.id && inDefi(q))).slice(0, 10), t.name); }
function startErrors() { start("errors", shuffle(wrongIds(S).map(id => QBY[id]).filter(inDefi)).slice(0, 10), "Atelier des erreurs"); }
function startExam() { start("exam", shuffle(Q.filter(active)).slice(0, EXAM.questions), "Examen blanc"); }

/* ---------- fenêtres ---------- */
let mAct = null, mPrev = null;
function confirmBox(t, p, yes, fn) { mPrev = document.activeElement; $("#mT").textContent = t; $("#mP").textContent = p; $("#mYes").textContent = yes; mAct = fn; $("#modal").classList.add("on"); $("#mNo").focus(); }
function closeBox() { $("#modal").classList.remove("on"); mAct = null; if (mPrev && mPrev.focus) mPrev.focus(); }
let toastT = null;
function toast(text, btnText, fn) {
  $("#toastTx").textContent = text; const b = $("#toastBtn");
  b.classList.toggle("hidden", !btnText); b.textContent = btnText || ""; b.onclick = fn || null;
  $("#toast").classList.remove("hidden"); clearTimeout(toastT);
  if (!btnText) toastT = setTimeout(() => $("#toast").classList.add("hidden"), 4000);
}

/* ---------- réglages : sauvegarde ---------- */
function exportFile() {
  const blob = new Blob([JSON.stringify({ app: "route-du-permis", exported: new Date().toISOString(), state: S }, null, 1)], { type: "application/json" });
  const a = el("a"); a.href = URL.createObjectURL(blob); a.download = `route-du-permis-${new Date().toLocaleDateString("fr-BE").replace(/\//g, "-")}.json`;
  document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  $("#bkMsg").textContent = "Fichier exporté."; $("#bkMsg").className = "msg okm";
}
async function importFile(f) {
  const m = $("#bkMsg");
  try {
    if (f.size > 2e6) throw new Error("trop gros");
    const j = JSON.parse(await f.text());
    const inc = clean(j.state || j, new Set(Q.map(x => x.id)), THEMES.map(x => x.id));
    S = merge(S, inc); save(); renderHome();
    m.textContent = "Progression importée et fusionnée avec celle de cet appareil."; m.className = "msg okm";
  } catch (e) { m.textContent = "Ce fichier n’est pas une sauvegarde de Route du permis."; m.className = "msg err"; }
}

/* ---------- réglages : compte ---------- */
let syncing = false, lastSync = 0;
async function syncNow() {
  if (!sync.enabled() || syncing || !navigator.onLine) return;
  const s = await sync.session(); if (!s) return;
  syncing = true;
  try {
    const remote = await sync.pull();
    const ids = new Set(Q.map(x => x.id)), th = THEMES.map(x => x.id);
    if (remote) S = merge(S, clean(remote, ids, th));
    S.dirty = false; await store.save(S); await sync.push(S);
    lastSync = Date.now(); renderHome(); if ($("#settings").classList.contains("on")) renderSync();
  } catch (e) { /* on réessaiera : S.dirty reste vrai sur le disque */ }
  syncing = false;
}
async function renderSync() {
  const box = $("#syncBox");
  if (!sync.enabled()) { box.innerHTML = `<div class="card"><p>La synchronisation n’est pas encore configurée. Ta progression reste enregistrée sur cet appareil.</p></div>`; return; }
  const s = await sync.session();
  if (s) {
    box.innerHTML = `<div class="card"><p>Connecté : <strong>${esc(s.user.email || "")}</strong>. ${lastSync ? "Dernière synchronisation à " + new Date(lastSync).toLocaleTimeString("fr-BE", { hour: "2-digit", minute: "2-digit" }) + "." : "Synchronisation en attente."}</p><div class="row"><button class="btn" id="syncGo">Synchroniser maintenant</button><button class="btn alt" id="outBtn">Se déconnecter</button></div></div>`;
  } else {
    box.innerHTML = `<form class="card" id="authForm" novalidate><p>Crée un compte pour retrouver ta progression sur tous tes appareils.</p>
    <div class="field"><label for="em">Adresse e-mail</label><input id="em" type="email" autocomplete="email" required inputmode="email"></div>
    <div class="field"><label for="pw">Mot de passe (8 caractères minimum)</label><input id="pw" type="password" autocomplete="current-password" minlength="8" required></div>
    <p class="msg" id="authMsg" aria-live="polite"></p>
    <div class="row"><button class="btn" type="submit" data-act="in">Se connecter</button><button class="btn alt" type="submit" data-act="up">Créer un compte</button></div></form>`;
  }
}
async function onAuth(e) {
  e.preventDefault();
  const act = e.submitter ? e.submitter.dataset.act : "in", m = $("#authMsg");
  const email = $("#em").value.trim(), pw = $("#pw").value;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { m.textContent = "Adresse e-mail invalide."; m.className = "msg err"; return; }
  if (pw.length < 8) { m.textContent = "Le mot de passe doit faire au moins 8 caractères."; m.className = "msg err"; return; }
  if (!navigator.onLine) { m.textContent = "Pas de connexion. Réessaie quand tu es en ligne."; m.className = "msg err"; return; }
  m.textContent = act === "up" ? "Création du compte…" : "Connexion…"; m.className = "msg";
  try {
    if (act === "up") {
      const needConfirm = await sync.signUp(email, pw);
      if (needConfirm) { m.textContent = "Compte créé. Ouvre l’e-mail de confirmation, puis reviens ici pour te connecter."; m.className = "msg okm"; return; }
    } else await sync.signIn(email, pw);
    await syncNow(); renderSync(); toast("Connecté. Progression synchronisée.");
  } catch (err) {
    const t = String(err && err.message || "");
    m.textContent = /Invalid login/i.test(t) ? "E-mail ou mot de passe incorrect." : /confirm/i.test(t) ? "Adresse pas encore confirmée. Ouvre l’e-mail de confirmation." : /rate|many/i.test(t) ? "Trop de tentatives. Attends quelques minutes." : "Échec. Vérifie ta connexion et réessaie.";
    m.className = "msg err";
  }
}
function initSync() {
  if (!sync.enabled()) return;
  syncNow();
  addEventListener("online", syncNow);
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") syncNow(); });
}

/* ---------- installation ---------- */
let deferredPrompt = null;
addEventListener("beforeinstallprompt", e => { e.preventDefault(); deferredPrompt = e; $("#installBtn").classList.remove("hidden"); });

/* ---------- service worker et mises à jour ---------- */
if ("serviceWorker" in navigator) {
  addEventListener("load", async () => {
    try {
      const reg = await navigator.serviceWorker.register("sw.js");
      const offer = w => toast("Nouvelle version disponible.", "Mettre à jour", () => w.postMessage("skipWaiting"));
      if (reg.waiting && navigator.serviceWorker.controller) offer(reg.waiting);
      reg.addEventListener("updatefound", () => { const w = reg.installing; w && w.addEventListener("statechange", () => { if (w.state === "installed" && navigator.serviceWorker.controller) offer(w); }); });
      let reloaded = false;
      navigator.serviceWorker.addEventListener("controllerchange", () => { if (reloaded) return; reloaded = true; location.reload(); });
      setInterval(() => reg.update().catch(() => {}), 60 * 60 * 1000);
    } catch (e) {}
  });
}

/* ---------- événements ---------- */
document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.dataset.t !== undefined) { const i = +b.dataset.t; if (unlocked(i)) openLesson(i); }
  else if (b.dataset.exam) { if (examOpen()) startExam(); }
  else if (b.hasAttribute("data-home")) { renderHome(); show("home"); }
  else if (b.hasAttribute("data-retry")) startTheme(curTheme);
  else if (b.dataset.go !== undefined) openLesson(+b.dataset.go);
  else if (b.dataset.j !== undefined) answer(+b.dataset.j);
  else if (b.id === "lGo") startTheme(curTheme);
  else if (b.id === "nextB") nextQ();
  else if (b.id === "errGo" || b.id === "errGo2") startErrors();
  else if (b.id === "exGo" || b.id === "exGo2") startExam();
  else if (b.id === "setBtn") { renderSync(); show("settings"); }
  else if (b.id === "expBtn") exportFile();
  else if (b.id === "syncGo") syncNow().then(() => toast(lastSync ? "Synchronisé." : "Synchronisation impossible pour l’instant."));
  else if (b.id === "outBtn") sync.signOut().then(renderSync);
  else if (b.id === "installBtn" && deferredPrompt) { deferredPrompt.prompt(); deferredPrompt = null; b.classList.add("hidden"); }
  else if (b.id === "quit") confirmBox("Quitter la partie ?", "Les réponses déjà données comptent pour tes XP et tes erreurs, mais le score de cette partie sera perdu.", "Quitter", () => { clearInterval(tick); renderHome(); show("home"); });
  else if (b.id === "resetBtn") confirmBox("Tout remettre à zéro ?", "Étapes, étoiles, XP, erreurs et examens seront effacés sur cet appareil. Exporte d’abord une sauvegarde si tu veux pouvoir revenir en arrière.", "Effacer", () => { S = blank(); save(); renderHome(); show("home"); });
  else if (b.id === "mYes") { const f = mAct; closeBox(); f && f(); }
  else if (b.id === "mNo") closeBox();
});
document.addEventListener("submit", e => { if (e.target.id === "authForm") onAuth(e); });
$("#impFile").addEventListener("change", e => { const f = e.target.files[0]; if (f) importFile(f); e.target.value = ""; });
document.addEventListener("keydown", e => {
  if ($("#modal").classList.contains("on")) {
    if (e.key === "Escape") closeBox();
    if (e.key === "Tab") { const f = [$("#mYes"), $("#mNo")], i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? f.length - 1 : 1)) % f.length].focus(); }
    return;
  }
  if (!$("#play").classList.contains("on") || !G) return;
  const k = e.key.toLowerCase(), idx = { a: 0, b: 1, c: 2, "1": 0, "2": 1, "3": 2 }[k];
  if (idx !== undefined && G.ans[G.i] === undefined && idx < G.list[G.i].ord.length) { e.preventDefault(); answer(idx); }
  else if (e.key === "Enter" && $("#nextB") && document.activeElement !== $("#nextB")) { e.preventDefault(); nextQ(); }
});
// Sauvegarde immédiate quand l'application passe en arrière-plan.
document.addEventListener("visibilitychange", () => { if (document.visibilityState === "hidden") store.save(S); });

boot().catch(() => {
  document.body.innerHTML = '<div class="wrap band"><h1>Chargement impossible</h1><p>Le contenu n’a pas pu être chargé. Vérifie ta connexion pour la première ouverture, puis rouvre l’application.</p></div>';
});

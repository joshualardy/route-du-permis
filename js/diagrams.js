// Schémas explicatifs (vue de dessus ou de profil) : stationnement, écart cycliste, sommet de côte,
// distances d'arrêt, lignes au sol, couloir de secours. Circulation à droite.
const K = "#141a24", W = "#fff", R = "#d7262e", B = "#1f4e9c", Y = "#f6c500", GR = "#2fa84f", ROAD = "#5b616b", GRASS = "#9cc58a", WALK = "#cfd3da";
const txt = (x, y, t, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || "middle"}" font-size="${o.s || 10}" font-weight="${o.w || 700}" font-family="Atkinson Hyperlegible,sans-serif" fill="${o.c || K}">${t}</text>`;
const carTop = (x, y, c = B, rot = 0, w = 26, h = 12) => `<g transform="translate(${x} ${y}) rotate(${rot})"><rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="3" fill="${c}" stroke="${W}" stroke-width="1.2"/><rect x="${w / 2 - 9}" y="${-h / 2 + 2}" width="5" height="${h - 4}" rx="1" fill="#cfe0f7"/></g>`;
const tag = (x, y, t, bg = W) => `<rect x="${x - 13}" y="${y - 8}" width="26" height="14" rx="3" fill="${bg}" stroke="${K}" stroke-width=".8"/>${txt(x, y + 3, t, { s: 9 })}`;
const ok = (x, y) => `<circle cx="${x}" cy="${y}" r="8" fill="${GR}"/><path d="M${x - 4} ${y}l3 3 5-6" stroke="${W}" stroke-width="2" fill="none"/>`;
const no = (x, y) => `<circle cx="${x}" cy="${y}" r="8" fill="${R}"/><path d="M${x - 3.5} ${y - 3.5}l7 7M${x + 3.5} ${y - 3.5}l-7 7" stroke="${W}" stroke-width="2"/>`;
const wrap = (w, h, body, label) => `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" class="scene wide">${body}</svg>`;

// Rue vue de dessus : carrefour, passage pour piétons, arrêt de bus. Échelle : 3 px par mètre.
function parking(sc) {
  let b = `<rect width="320" height="150" fill="${WALK}"/><rect x="0" y="40" width="320" height="70" fill="${ROAD}"/><rect x="18" y="110" width="30" height="40" fill="${ROAD}"/>`;
  b += `<path d="M0 75h320" stroke="${W}" stroke-width="1.5" stroke-dasharray="8 6"/>`;
  for (let i = 0; i < 6; i++) b += `<rect x="${152 + i * 0}" y="${42 + i * 11}" width="16" height="7" fill="${W}"/>`;
  b += `<rect x="262" y="112" width="4" height="22" fill="${K}"/><rect x="255" y="112" width="18" height="10" rx="2" fill="${B}"/>${txt(264, 120, "BUS", { s: 6, c: W })}`;
  b += `<path d="M8 104h14" stroke="${W}" stroke-width="2"/><path d="M20 100l6 4-6 4" fill="${W}"/>`;
  if (sc.zones !== false) {
    const z = (x1, x2, t) => `<rect x="${x1}" y="97" width="${x2 - x1}" height="12" fill="${R}" opacity=".55"/>${txt((x1 + x2) / 2, 94, t, { s: 8, c: W })}`;
    b += z(48, 63, "5 m") + z(137, 152, "5 m") + z(219, 259, "15 m") + z(269, 309, "15 m");
  }
  for (const c of sc.cars || []) b += carTop(c.x, 103, c.c || "#4a5568") + (c.label ? tag(c.x, 88, c.label) : "") + (c.ok === true ? ok(c.x, 128) : c.ok === false ? no(c.x, 128) : "");
  b += txt(33, 146, "carrefour", { s: 8 }) + txt(160, 36, "passage pour piétons", { s: 8 }) + txt(264, 146, "arrêt de bus", { s: 8 });
  return wrap(320, 150, b, "Rue vue de dessus avec carrefour, passage pour piétons et arrêt de bus");
}

// Dépassement d'un cycliste : écart latéral.
function bike(sc) {
  let b = `<rect width="300" height="130" fill="${GRASS}"/><rect x="0" y="20" width="300" height="80" fill="${ROAD}"/><path d="M0 50h300" stroke="${W}" stroke-width="1.5" stroke-dasharray="10 7"/>`;
  b += carTop(150, 64, R, 0, 34, 16) + `<path d="M100 64 H132" stroke="${R}" stroke-width="2" stroke-dasharray="5 4"/>`;
  b += `<g transform="translate(150 90)"><rect x="-10" y="-2" width="20" height="4" rx="2" fill="${K}"/><circle cx="0" cy="0" r="4" fill="${Y}"/></g>`;
  b += `<path d="M178 72V86M173 72h10M173 86h10" stroke="${W}" stroke-width="1.6"/>` + txt(188, 82, "écart", { a: "start", s: 9, c: W });
  b += txt(150, 116, sc.label || "Au moins 1 m en agglomération, 1,5 m hors agglomération", { s: 9 });
  b += txt(112, 94, "cycliste", { s: 8, c: W }) + txt(150, 44, "ta voiture", { s: 8, c: W });
  return wrap(300, 130, b, "Voiture qui dépasse un cycliste en laissant un écart latéral");
}

// Sommet de côte vu de profil : pas de visibilité.
function crest(sc = {}) {
  let b = `<rect width="300" height="140" fill="#dfe9f7"/><path d="M0 120 Q150 10 300 120 V140 H0z" fill="${GRASS}"/><path d="M0 120 Q150 10 300 120" stroke="${ROAD}" stroke-width="8" fill="none"/>`;
  b += `<g transform="translate(70 76) rotate(-30)"><rect x="-14" y="-7" width="28" height="12" rx="3" fill="#4a5568"/></g>`;
  b += `<g transform="translate(40 96) rotate(-36)"><rect x="-11" y="-6" width="22" height="10" rx="3" fill="${R}"/></g>`;
  b += `<g transform="translate(236 78) rotate(32)"><rect x="-11" y="-6" width="22" height="10" rx="3" fill="${B}"/></g>`;
  b += `<path d="M48 88 L150 56" stroke="${K}" stroke-width="1.2" stroke-dasharray="4 3"/><path d="M150 56 L250 26" stroke="${R}" stroke-width="1.2" stroke-dasharray="4 3"/>`;
  if (sc.quiz) return wrap(300, 140, b.replace(/<g transform="translate\(236[^]*$/, "") + txt(40, 118, "toi", { s: 9 }), "Profil d’une côte : tu suis une voiture lente avant le sommet");
  b += no(150, 40) + txt(150, 22, "ta vue s’arrête au sommet", { s: 9 });
  b += txt(40, 118, "toi", { s: 9 }) + txt(240, 104, "en face", { s: 9 }) + txt(150, 134, "Dépassement interdit sans visibilité suffisante", { s: 10, c: R });
  return wrap(300, 140, b, "Profil d’une côte : la voiture qui veut dépasser ne voit pas celle qui arrive en face");
}

// Distance d'arrêt = réaction (1 s) + freinage (sol sec, 7 m/s²).
function stopdist() {
  const rows = [30, 50, 90, 120].map(v => { const r = v / 3.6, f = (v / 3.6) ** 2 / 14; return { v, r, f }; });
  const sc = 1.9; let b = `<rect width="320" height="150" fill="${W}"/>`;
  rows.forEach((x, i) => {
    const y = 22 + i * 30;
    b += txt(50, y + 9, `${x.v} km/h`, { a: "end", s: 9 });
    b += `<rect x="56" y="${y}" width="${x.r * sc}" height="12" fill="${B}"/><rect x="${56 + x.r * sc}" y="${y}" width="${x.f * sc}" height="12" fill="${R}"/>`;
    b += txt(60 + (x.r + x.f) * sc, y + 9, `${Math.round(x.r + x.f)} m`, { a: "start", s: 9 });
  });
  b += `<rect x="36" y="140" width="10" height="7" fill="${B}"/>${txt(50, 146, "réaction (1 s)", { a: "start", s: 8 })}<rect x="130" y="140" width="10" height="7" fill="${R}"/>${txt(144, 146, "freinage, sol sec", { a: "start", s: 8 })}`;
  return wrap(320, 152, b, "Distance d’arrêt à 30, 50, 90 et 120 km/h");
}

// Lignes au sol : continue, discontinue, mixte.
function lines(sc) {
  if (sc.quiz) {
    let b = `<rect width="200" height="150" fill="${W}"/><rect x="40" y="6" width="120" height="138" fill="${ROAD}"/>`;
    const L = (x, d) => `<path d="M${x} 6v138" stroke="${W}" stroke-width="3" ${d ? 'stroke-dasharray="12 9"' : ""}/>`;
    b += sc.quiz === "cont" ? L(100, false) : sc.quiz === "disc" ? L(100, true) : sc.quiz === "mixR" ? L(96, true) + L(104, false) : L(96, false) + L(104, true);
    b += carTop(130, 120, R, -90, 24, 12) + carTop(130, 60, "#4a5568", -90, 24, 12) + txt(160, 136, "toi", { a: "start", s: 9 });
    return wrap(200, 150, b, "Ligne au milieu de la chaussée, vue de dessus");
  }
  const panel = (x, kind, title, verdict) => {
    let b = `<rect x="${x}" y="18" width="92" height="96" fill="${ROAD}"/>`;
    if (kind === "cont") b += `<path d="M${x + 46} 18v96" stroke="${W}" stroke-width="2.5"/>`;
    if (kind === "disc") b += `<path d="M${x + 46} 18v96" stroke="${W}" stroke-width="2.5" stroke-dasharray="10 8"/>`;
    if (kind === "mixL") b += `<path d="M${x + 43} 18v96" stroke="${W}" stroke-width="2.5"/><path d="M${x + 49} 18v96" stroke="${W}" stroke-width="2.5" stroke-dasharray="10 8"/>`;
    if (kind === "mixR") b += `<path d="M${x + 43} 18v96" stroke="${W}" stroke-width="2.5" stroke-dasharray="10 8"/><path d="M${x + 49} 18v96" stroke="${W}" stroke-width="2.5"/>`;
    b += carTop(x + 68, 92, R, -90, 22, 11) + `<path d="M${x + 68} 80 Q ${x + 68} 60 ${x + 26} 44" stroke="${verdict ? GR : R}" stroke-width="2" fill="none" stroke-dasharray="5 4"/>`;
    b += (verdict ? ok : no)(x + 22, 34) + txt(x + 46, 130, title, { s: 8 });
    return b;
  };
  const b = `<rect width="320" height="140" fill="${W}"/>` + panel(8, "cont", "Continue", false) + panel(114, "disc", "Discontinue", true) + panel(220, sc.mixte === "mine-cont" ? "mixR" : "mixL", sc.mixte === "mine-cont" ? "Mixte : continue côté toi" : "Mixte : discontinue côté toi", sc.mixte !== "mine-cont");
  return wrap(320, 140, b.replace(/(Mixte[^<]*)/, m => m), "Lignes au sol : continue, discontinue et mixte");
}

// Couloir de secours : deux bandes et trois bandes.
function corridor() {
  const lane = (x0, n) => {
    let b = `<rect x="${x0}" y="10" width="${n * 34 + 4}" height="120" fill="${ROAD}"/>`;
    for (let i = 1; i < n; i++) b += `<path d="M${x0 + 2 + i * 34} 10v120" stroke="${W}" stroke-width="1.2" stroke-dasharray="8 6"/>`;
    for (let i = 0; i < n; i++) { const left = i === 0; const dx = left ? -8 : 8; for (let k = 0; k < 3; k++) b += carTop(x0 + 19 + i * 34 + dx, 30 + k * 36, "#4a5568", -90, 22, 11); }
    const cx = x0 + 2 + 34; b += `<rect x="${cx - 6}" y="12" width="12" height="116" fill="${Y}" opacity=".45"/>`;
    b += `<g transform="translate(${cx} 118) rotate(-90)"><rect x="-11" y="-6" width="22" height="12" rx="3" fill="${W}" stroke="${R}" stroke-width="1.5"/><path d="M-3 0h6M0 -3v6" stroke="${R}" stroke-width="1.5"/></g>`;
    return b;
  };
  let b = `<rect width="320" height="160" fill="${GRASS}"/>` + lane(20, 2) + lane(170, 3);
  b += txt(57, 148, "2 bandes", { s: 9 }) + txt(223, 148, "3 bandes ou plus", { s: 9 }) + txt(160, 156, "", {});
  return wrap(320, 160, b, "Couloir de secours sur deux et trois bandes");
}

export const DIAGRAMS = { parking, bike, crest, stopdist, lines, corridor };

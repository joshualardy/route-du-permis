// Dessins vectoriels simplifiés des panneaux belges (arrêté royal du 1er décembre 1975, art. 65 à 71).
// Formes et couleurs suivent le texte ; les pictogrammes sont des simplifications, pas les modèles officiels.
const R = "#d7262e", B = "#1f4e9c", Y = "#f6c500", K = "#141a24", W = "#fff", G = "#8b93a1", O = "#f08a00";

/* ---------- pictogrammes (dessinés dans une boîte 100x100, centre 50,50) ---------- */
const P = {};
P.car = (c = K) => `<g fill="${c}"><path d="M22 58h56v-9l-8-3-8-10H38l-8 10-8 3z"/><circle cx="33" cy="60" r="6"/><circle cx="67" cy="60" r="6"/></g><path d="M40 39h20l6 8H34z" fill="${W}" opacity=".9"/>`;
P.carTop = (c = K) => `<g fill="${c}"><rect x="40" y="22" width="20" height="56" rx="7"/></g><rect x="43" y="32" width="14" height="10" rx="2" fill="${W}"/>`;
P.truck = (c = K) => `<g fill="${c}"><rect x="18" y="32" width="42" height="26"/><path d="M62 40h12l8 9v9H62z"/><circle cx="30" cy="61" r="6"/><circle cx="72" cy="61" r="6"/></g>`;
P.bus = (c = K) => `<g fill="${c}"><rect x="16" y="32" width="68" height="26" rx="4"/><circle cx="30" cy="61" r="6"/><circle cx="70" cy="61" r="6"/></g><g fill="${W}"><rect x="22" y="37" width="10" height="8"/><rect x="36" y="37" width="10" height="8"/><rect x="50" y="37" width="10" height="8"/><rect x="64" y="37" width="12" height="8"/></g>`;
P.moto = (c = K) => `<g fill="none" stroke="${c}" stroke-width="5"><circle cx="28" cy="60" r="10"/><circle cx="72" cy="60" r="10"/></g><path d="M28 60l14-16h18l12 16M50 44l-4-8h-8M60 44l6-6" fill="none" stroke="${c}" stroke-width="6" stroke-linejoin="round"/>`;
P.moped = (c = K) => `<g fill="none" stroke="${c}" stroke-width="4"><circle cx="30" cy="62" r="9"/><circle cx="70" cy="62" r="9"/></g><path d="M30 62l12-14h20l8 14M62 48l2-12h8" fill="none" stroke="${c}" stroke-width="5" stroke-linejoin="round"/><rect x="40" y="50" width="16" height="8" fill="${c}"/>`;
P.bike = (c = K) => `<g fill="none" stroke="${c}" stroke-width="5" stroke-linejoin="round"><circle cx="28" cy="60" r="12"/><circle cx="72" cy="60" r="12"/><path d="M28 60l14-20h22l8 20M42 40l8 20 14-20M38 34h10M62 40l-3-8h8"/></g>`;
P.ped = (c = K) => `<g fill="${c}"><circle cx="52" cy="20" r="7"/><path d="M48 30h10l6 20-5 2-5-14-2 14 8 26h-7l-7-22-6 22h-7l8-28 1-14-6 10-5-3z"/></g>`;
P.kids = (c = K) => `<g fill="${c}"><circle cx="38" cy="24" r="6"/><path d="M34 32h9l4 18-4 1-3-10-2 10 6 24h-6l-5-18-4 18h-6l6-24 1-12-4 8-4-2z"/><circle cx="64" cy="34" r="5"/><path d="M60 41h8l3 15-3 1-3-8-1 8 4 18h-5l-4-14-3 14h-5l5-18 1-10z"/></g>`;
P.rider = (c = K) => `<g fill="${c}"><path d="M20 52c6-8 16-10 30-10h16l8-10 6 4-4 10v14l4 18h-5l-5-16h-6v16h-5l-1-16H40l-6 16h-5l3-16c-6-2-10-6-12-10z"/><circle cx="50" cy="20" r="6"/><path d="M46 27h8l2 16H44z"/></g>`;
P.cart = (c = K) => `<g fill="${c}"><rect x="30" y="40" width="40" height="16"/><circle cx="50" cy="62" r="8"/></g><path d="M30 44L16 36" stroke="${c}" stroke-width="5"/>`;
P.tractor = (c = K) => `<g fill="${c}"><rect x="40" y="32" width="20" height="20"/><rect x="54" y="44" width="22" height="12"/><circle cx="44" cy="60" r="13"/><circle cx="74" cy="64" r="8"/></g><circle cx="44" cy="60" r="5" fill="${W}"/>`;
P.deer = (c = K) => `<g fill="${c}"><path d="M24 74l4-22c-4-4-4-10 2-12h30l10-10 6 2-2 10-6 6 2 26h-6l-4-18H38l-4 18z"/><path d="M70 22l-4-10M74 22l6-10M66 18l-8-4M78 16l8-2" stroke="${c}" stroke-width="3"/></g>`;
P.cow = (c = K) => `<g fill="${c}"><path d="M18 40h50l8-6h8v14l-8 4v22h-6V56H30v18h-6V52c-4-2-6-6-6-12z"/><path d="M82 34l4-6M76 34l-2-6" stroke="${c}" stroke-width="3"/></g>`;
P.plane = (c = K) => `<path d="M50 14c4 0 5 6 5 14v12l28 14v8l-28-8v16l8 6v6l-13-4-13 4v-6l8-6V54l-28 8v-8l28-14V28c0-8 1-14 5-14z" fill="${c}"/>`;
P.lights = () => `<rect x="38" y="18" width="24" height="64" rx="6" fill="${K}"/><circle cx="50" cy="31" r="7" fill="${R}"/><circle cx="50" cy="50" r="7" fill="${Y}"/><circle cx="50" cy="69" r="7" fill="#2fa84f"/>`;
P.worker = (c = K) => `<g fill="${c}"><circle cx="40" cy="22" r="7"/><path d="M34 31l10-2 10 18-4 4-6-8 6 30h-6l-6-20-6 20h-6l8-30-6 10-4-4z"/><path d="M52 46l20-14 3 4-20 14z"/><path d="M60 74c4-10 18-10 22 0z"/></g>`;
P.wind = (c = K) => `<path d="M24 20v62" stroke="${c}" stroke-width="5"/><path d="M26 22l52 8v18l-52 8z" fill="${R}" stroke="${c}" stroke-width="3"/><path d="M44 25v29M60 27v25" stroke="${W}" stroke-width="5"/>`;
P.rocks = (c = K) => `<path d="M30 18v64h40" fill="none" stroke="${c}" stroke-width="5"/><g fill="${c}"><circle cx="44" cy="40" r="6"/><circle cx="56" cy="56" r="5"/><circle cx="48" cy="70" r="7"/><circle cx="62" cy="72" r="4"/></g>`;
P.gravel = (c = K) => P.car(c) + `<g fill="${c}"><circle cx="20" cy="72" r="3"/><circle cx="30" cy="76" r="3"/><circle cx="26" cy="68" r="2"/><circle cx="14" cy="66" r="2"/></g>`;
P.slip = (c = K) => `<g transform="translate(0,-8)">${P.car(c)}</g><path d="M28 70c6-6 10 6 16 0s10 6 16 0M44 80c6-6 10 6 16 0s10 6 16 0" fill="none" stroke="${c}" stroke-width="4"/>`;
P.bump = (c = K) => `<path d="M14 70h18c6 0 8-16 18-16s12 16 18 16h18" fill="none" stroke="${c}" stroke-width="7"/>`;
P.bumps = (c = K) => `<path d="M10 70h12c4 0 6-14 14-14s10 14 14 14h0c4 0 6-14 14-14s10 14 14 14h12" fill="none" stroke="${c}" stroke-width="6"/>`;
P.slopeDown = (c = K) => `<path d="M16 34l68 40H16z" fill="${c}"/><text x="58" y="44" font-size="18" font-weight="800" font-family="Overpass,sans-serif" fill="${c}">10%</text>`;
P.slopeUp = (c = K) => `<path d="M16 74h68V34z" fill="${c}"/><text x="18" y="46" font-size="18" font-weight="800" font-family="Overpass,sans-serif" fill="${c}">10%</text>`;
P.narrow = (side) => {
  const l = side !== "r" ? "M36 18c0 22 10 26 10 40v24" : "M36 18v64";
  const r = side !== "l" ? "M64 18c0 22-10 26-10 40v24" : "M64 18v64";
  return `<path d="${l}M${r.slice(1)}" fill="none" stroke="${K}" stroke-width="7"/>`;
};
P.bridge = (c = K) => `<path d="M14 72h30l12-26 6 3-12 23h36" fill="none" stroke="${c}" stroke-width="6"/><path d="M14 80h72" stroke="${c}" stroke-width="4"/>`;
P.quay = (c = K) => `<g transform="translate(-4,-14) scale(.9)">${P.car(c)}</g><path d="M14 62h40v20" fill="none" stroke="${c}" stroke-width="5"/><path d="M58 76c5-4 9 4 14 0s9 4 14 0" fill="none" stroke="${c}" stroke-width="4"/>`;
P.curve = (d) => {
  const paths = { l: "M58 84V52c0-14-12-16-16-24", r: "M42 84V52c0-14 12-16 16-24", dl: "M50 86V68c0-10 14-12 14-22S50 30 46 20", dr: "M50 86V68c0-10-14-12-14-22S50 30 54 20" };
  return `<path d="${paths[d]}" fill="none" stroke="${K}" stroke-width="8" stroke-linecap="round"/>`;
};
P.twoWay = () => `<path d="M38 84V26" stroke="${K}" stroke-width="7"/><path d="M38 14l-10 16h20z" fill="${K}"/><path d="M62 16v58" stroke="${K}" stroke-width="7"/><path d="M62 86l-10-16h20z" fill="${K}"/>`;
P.gate = () => `<g fill="${K}"><rect x="20" y="40" width="60" height="10"/><rect x="18" y="38" width="6" height="40"/></g><g fill="${W}"><rect x="32" y="41" width="8" height="8"/><rect x="50" y="41" width="8" height="8"/><rect x="68" y="41" width="8" height="8"/></g>`;
P.train = (c = K) => `<g fill="${c}"><rect x="16" y="38" width="44" height="22"/><rect x="58" y="28" width="22" height="32"/><rect x="24" y="28" width="8" height="10"/><circle cx="28" cy="64" r="6"/><circle cx="48" cy="64" r="6"/><circle cx="70" cy="64" r="6"/></g>`;
P.tram = (c = K) => `<g fill="${c}"><rect x="18" y="30" width="64" height="32" rx="5"/><path d="M50 30l-8-10h16z"/><circle cx="32" cy="66" r="5"/><circle cx="68" cy="66" r="5"/></g><g fill="${W}"><rect x="24" y="36" width="12" height="10"/><rect x="40" y="36" width="12" height="10"/><rect x="56" y="36" width="12" height="10"/></g>`;
P.queue = (c = K) => `<g transform="translate(0,14) scale(.78) translate(14,0)">${P.car(c)}</g><g transform="translate(0,-14) scale(.78) translate(14,0)">${P.car(c)}</g>`;
P.excl = (c = K) => `<rect x="44" y="18" width="12" height="44" rx="3" fill="${c}"/><circle cx="50" cy="74" r="7" fill="${c}"/>`;
P.ucross = (c = K) => `<path d="M50 84V20M24 50h52" stroke="${c}" stroke-width="10"/>`;
P.xcross = (c = K) => `<path d="M26 26l48 48M74 26L26 74" stroke="${c}" stroke-width="10"/>`;
P.prioCross = (c = K) => `<path d="M50 84V18" stroke="${c}" stroke-width="13"/><path d="M26 50h48" stroke="${c}" stroke-width="5"/>`;
P.house = (c = W) => `<path d="M20 50L50 22l30 28v32H20z" fill="${c}"/>`;
P.child = (c = W) => `<g fill="${c}"><circle cx="62" cy="52" r="5"/><path d="M58 59h8l3 12-3 1-2-6-1 6 3 12h-4l-3-9-2 9h-4l3-12v-8l-3 6-3-2z"/></g>`;
P.tent = (c = W) => `<path d="M50 22L18 78h64z" fill="${c}"/><path d="M50 50l-10 28h20z" fill="${B}"/>`;
P.bed = (c = W) => `<g fill="${c}"><rect x="16" y="54" width="68" height="10"/><rect x="16" y="36" width="6" height="40"/><rect x="78" y="54" width="6" height="22"/><circle cx="32" cy="46" r="7"/><rect x="42" y="44" width="36" height="10" rx="3"/></g>`;
P.fork = (c = W) => `<g fill="${c}"><path d="M34 18h4v18h3V18h4v18h3V18h4v22c0 6-4 8-6 8v34h-6V48c-2 0-6-2-6-8z"/><path d="M62 18c8 4 8 20 8 30h-4v34h-6V18z"/></g>`;
P.cup = (c = W) => `<path d="M24 36h44v18c0 14-10 22-22 22s-22-8-22-22z" fill="${c}"/><path d="M68 42c12 0 12 16 0 16" fill="none" stroke="${c}" stroke-width="5"/><path d="M20 82h56" stroke="${c}" stroke-width="5"/>`;
P.phone = (c = W) => `<path d="M28 24c8-6 14-4 16 4l2 8c1 4-2 6-6 8 4 10 10 16 18 20 2-4 4-6 8-6l10 2c8 2 8 10 2 16-6 6-18 6-34-10S20 30 28 24z" fill="${c}"/>`;
P.fuel = (c = W) => `<g fill="${c}"><rect x="26" y="20" width="32" height="62" rx="3"/><path d="M58 32h8l6 8v30c0 6-8 6-8 0V54h-6"/></g><rect x="32" y="27" width="20" height="14" fill="${B}"/>`;
P.caravan = (c = W) => `<g fill="${c}"><rect x="18" y="30" width="54" height="32" rx="6"/><rect x="72" y="54" width="14" height="4"/><circle cx="40" cy="66" r="7"/></g><rect x="26" y="38" width="14" height="10" fill="${B}"/>`;
P.hostel = (c = W) => P.house(c) + `<path d="M40 82V62h20v20" fill="${B}"/>`;
P.info = (c = W) => `<circle cx="50" cy="24" r="8" fill="${c}"/><rect x="42" y="38" width="16" height="44" rx="2" fill="${c}"/>`;
P.redcross = () => `<rect x="20" y="20" width="60" height="60" fill="${W}"/><path d="M50 30v40M30 50h40" stroke="${R}" stroke-width="12"/>`;
P.extinct = () => `<rect x="20" y="20" width="60" height="60" fill="${W}"/><rect x="40" y="34" width="20" height="40" rx="5" fill="${R}"/><path d="M46 34v-6h12l6-4" fill="none" stroke="${R}" stroke-width="4"/>`;
P.hospitalH = () => `<rect x="20" y="20" width="60" height="60" fill="${W}"/><text x="50" y="72" text-anchor="middle" font-size="52" font-weight="900" font-family="Overpass,sans-serif" fill="${B}">H</text>`;
P.water = (c = W) => `<path d="M12 40c8-8 14 8 22 0s14 8 22 0 14 8 22 0 10 8 12 4M12 60c8-8 14 8 22 0s14 8 22 0 14 8 22 0 10 8 12 4" fill="none" stroke="${c}" stroke-width="6"/>`;
P.radio = (c = W) => `<path d="M50 40v42" stroke="${c}" stroke-width="5"/><path d="M36 30c8-10 20-10 28 0M28 22c12-16 32-16 44 0" fill="none" stroke="${c}" stroke-width="5"/><circle cx="50" cy="38" r="5" fill="${c}"/>`;
P.lez = () => `<circle cx="50" cy="50" r="30" fill="#2fa84f"/><text x="50" y="58" text-anchor="middle" font-size="22" font-weight="900" font-family="Overpass,sans-serif" fill="${W}">LEZ</text>`;
P.tunnel = (c = W) => `<path d="M16 82V50c0-20 16-34 34-34s34 14 34 34v32H66V52c0-10-7-18-16-18s-16 8-16 18v30z" fill="${c}"/>`;
P.highway = (c = W) => `<path d="M14 40h72v8H14z" fill="${c}"/><path d="M30 48l-10 34h10l8-34M70 48l10 34H70l-8-34" fill="${c}"/><path d="M50 56v8M50 70v10" stroke="${c}" stroke-width="4"/>`;
P.exit = (c = W) => `<g fill="${c}"><circle cx="34" cy="20" r="7"/><path d="M30 30l12 2 6 14 10 2-1 6-14-3-2-5-4 12 10 10-4 18h-7l3-14-10-8-6 18h-7l9-30-6 4-3-8z"/></g><path d="M58 20h22v62H58" fill="none" stroke="${c}" stroke-width="4"/>`;
P.underpass = (c = W) => `${P.ped(c)}<path d="M14 84V60h72v24" fill="none" stroke="${c}" stroke-width="4"/>`;

/* ---------- formes ---------- */
const svg = (body, h = 100, w = 100) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img">${body}</svg>`;
const tri = (pict, s = 0.6) => svg(`<path d="M50 4L97 88H3z" fill="${W}" stroke="${R}" stroke-width="7" stroke-linejoin="round"/><g transform="translate(50,60) scale(${s}) translate(-50,-50)">${pict}</g>`);
const triDown = (inner = "") => svg(`<path d="M50 96L97 12H3z" fill="${W}" stroke="${R}" stroke-width="7" stroke-linejoin="round"/>${inner}`);
const circ = (pict, s = 0.62, bg = W) => svg(`<circle cx="50" cy="50" r="45" fill="${bg}" stroke="${R}" stroke-width="9"/><g transform="translate(50,50) scale(${s}) translate(-50,-50)">${pict}</g>`);
const blueC = (pict, s = 0.7) => svg(`<circle cx="50" cy="50" r="47" fill="${B}" stroke="${W}" stroke-width="2"/><g transform="translate(50,50) scale(${s}) translate(-50,-50)">${pict}</g>`);
const sq = (pict, s = 0.72, bg = B) => svg(`<rect x="3" y="3" width="94" height="94" rx="8" fill="${bg}" stroke="${W}" stroke-width="2"/><g transform="translate(50,50) scale(${s}) translate(-50,-50)">${pict}</g>`);
const sqWhiteIn = (pict, s = 0.62) => sq(`<rect x="10" y="10" width="80" height="80" rx="4" fill="${W}"/><g transform="translate(50,50) scale(${s / 0.72}) translate(-50,-50)">${pict}</g>`, 0.72);
const rect = (inner, h = 64, bg = B) => svg(`<rect x="2" y="2" width="96" height="${h - 4}" rx="6" fill="${bg}" stroke="${bg === W ? K : W}" stroke-width="2.5"/>${inner}`, h);
const T = (x, y, t, s = 20, c = K, w = 900) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${s}" font-weight="${w}" font-family="Overpass,sans-serif" fill="${c}">${t}</text>`;
const bar = (c = R) => `<path d="M18 82L82 18" stroke="${c}" stroke-width="9"/>`;
const greyBars = `<g stroke="${K}" stroke-width="3" opacity=".75"><path d="M20 72L72 20M28 80L80 28M14 62L62 14"/></g>`;
const panel = (sign, text) => svg(`<g transform="scale(.78) translate(14,0)">${sign.replace(/^<svg[^>]*>|<\/svg>$/g, "")}</g><rect x="20" y="80" width="60" height="18" fill="${W}" stroke="${K}" stroke-width="2"/>${T(50, 94, text, 13, K, 800)}`, 100);
const arrow = (d = "up", c = W) => {
  const a = { up: "M50 16l-18 22h12v46h12V38h12z", left: "M16 50l22-18v12h46v12H38v12z", right: "M84 50L62 32v12H16v12h46v12z",
    upLeft: "M60 86V54c0-10-8-14-18-14h-6v12L18 34l18-18v12h6c18 0 30 10 30 26v32z", upRight: "M40 86V54c0-10 8-14 18-14h6v12l18-18-18-18v12h-6c-18 0-30 10-30 26v32z",
    downRight: "M24 24l40 40v-14h12v34H42V72h14L16 32z" };
  return `<path d="${a[d]}" fill="${c}"/>`;
};
const octagon = () => svg(`<path d="M30 3h40l27 27v40L70 97H30L3 70V30z" fill="${R}" stroke="${W}" stroke-width="4"/>${T(50, 62, "STOP", 27, W)}`);
const diamond = (cross) => svg(`<path d="M50 3L97 50 50 97 3 50z" fill="${W}" stroke="${K}" stroke-width="2"/><path d="M50 16L84 50 50 84 16 50z" fill="${Y}"/>${cross ? `<path d="M30 70L70 30" stroke="${K}" stroke-width="9"/>` : ""}`);

/* ---------- catalogue des dessins ---------- */
const D = {
  // danger
  A1a: () => tri(P.curve("l")), A1b: () => tri(P.curve("r")), A1c: () => tri(P.curve("dl")), A1d: () => tri(P.curve("dr")),
  A3: () => tri(P.slopeDown()), A5: () => tri(P.slopeUp()),
  A7a: () => tri(P.narrow("b")), A7b: () => tri(P.narrow("l")), A7c: () => tri(P.narrow("r")),
  A9: () => tri(P.bridge()), A11: () => tri(P.quay()), A13: () => tri(P.bump()), A14: () => tri(P.bumps()),
  A15: () => tri(P.slip()), A17: () => tri(P.gravel()), A19: () => tri(P.rocks()), A21: () => tri(`<g transform="translate(50 44) scale(.78) translate(-52 -50)">${P.ped()}</g><g fill="${K}">${[0,1,2,3,4].map(i => `<rect x="${22 + i * 12}" y="76" width="8" height="8"/>`).join("")}</g>`),
  A23: () => tri(P.kids()), A25: () => tri(P.bike()), A27: () => tri(P.deer()), A29: () => tri(P.cow()),
  A31: () => tri(P.worker()), A33: () => tri(P.lights(), .62), A35: () => tri(P.plane()), A37: () => tri(P.wind()),
  A39: () => tri(P.twoWay()), A41: () => tri(P.gate()), A43: () => tri(P.train()),
  A45: () => svg(`<path d="M18 22l64 56M82 22L18 78" stroke="${R}" stroke-width="14"/><path d="M18 22l64 56M82 22L18 78" stroke="${W}" stroke-width="6"/>`),
  A47: () => svg(`<path d="M20 20l60 46M80 20L20 66M20 50l60 46M80 50L20 96" stroke="${R}" stroke-width="11"/><path d="M20 20l60 46M80 20L20 66M20 50l60 46M80 50L20 96" stroke="${W}" stroke-width="4"/>`, 100),
  A49: () => tri(P.tram()), A50: () => tri(P.queue()), A51: () => tri(P.excl()),
  // priorité
  B1: () => triDown(), B3: () => panel(triDown(), "150 m"), B5: () => octagon(), B7: () => panel(octagon(), "150 m"),
  B9: () => diamond(false), B11: () => diamond(true), B13: () => panel(diamond(true), "200 m"),
  B15: () => tri(P.prioCross(), .6), B17: () => tri(P.xcross(), .55),
  B19: () => svg(`<circle cx="50" cy="50" r="45" fill="${W}" stroke="${R}" stroke-width="9"/><path d="M36 76V38l-9 9M36 30l9 12" fill="none"/><path d="M36 30l-11 14h7v32h8V44h7z" fill="${K}"/><path d="M64 70l-11-14h7V24h8v32h7z" fill="${R}"/>`.replace('<path d="M36 76V38l-9 9M36 30l9 12" fill="none"/>', "").replace(`<path d="M36 30l-11 14h7v32h8V44h7z" fill="${K}"/><path d="M64 70l-11-14h7V24h8v32h7z" fill="${R}"/>`, `<path d="M36 72l-11-14h7V26h8v32h7z" fill="${K}"/><path d="M64 26l-11 14h7v32h8V40h7z" fill="${R}"/>`)),
  B21: () => sq(`<path d="M36 72l-11-14h7V26h8v32h7z" fill="${R}"/><path d="M64 26l-11 14h7v32h8V40h7z" fill="${W}"/>`, 1),
  B22: () => triDown(`<g transform="translate(50,40) scale(.36) translate(-50,-50)">${P.bike()}</g><path d="M56 56h10v10" fill="none" stroke="${Y}" stroke-width="4"/><path d="M60 64l6 8 6-8z" fill="${Y}"/>`),
  B23: () => triDown(`<g transform="translate(50,40) scale(.36) translate(-50,-50)">${P.bike()}</g><path d="M68 70V56" stroke="${Y}" stroke-width="4"/><path d="M62 58l6-8 6 8z" fill="${Y}"/>`),
  // interdiction
  C1: () => svg(`<circle cx="50" cy="50" r="47" fill="${R}"/><rect x="18" y="42" width="64" height="16" fill="${W}"/>`),
  C3: () => circ(""), C5: () => circ(P.car()), C6: () => circ(P.tractor()), C7: () => circ(P.moto()), C9: () => circ(P.moped()),
  C11: () => circ(P.bike()), C13: () => circ(P.car() + `<g transform="translate(26,0) scale(.6) translate(20,30)"><rect x="40" y="32" width="40" height="22" fill="${K}"/><circle cx="60" cy="58" r="5" fill="${K}"/></g>`),
  C15: () => circ(P.rider()), C17: () => circ(P.cart()), C19: () => circ(P.ped()),
  C21: () => circ(T(50, 60, "5t", 34)), C22: () => circ(P.bus()), C23: () => circ(P.truck()),
  C24a: () => circ(P.truck() + `<rect x="36" y="36" width="16" height="12" fill="${O}" stroke="${K}" stroke-width="1.5"/>`),
  C24b: () => circ(P.truck() + `<rect x="34" y="34" width="20" height="16" fill="${O}" stroke="${K}" stroke-width="1.5"/><path d="M44 36c-4 6 4 8 0 12" stroke="${K}" fill="none" stroke-width="2"/>`),
  C24c: () => circ(P.truck() + `<rect x="34" y="34" width="20" height="16" fill="${O}" stroke="${K}" stroke-width="1.5"/><path d="M36 46c4-3 6 3 10 0s6 3 8 0" stroke="${B}" fill="none" stroke-width="2"/>`),
  C25: () => circ(`<path d="M16 50h68M16 40v20M84 40v20" stroke="${K}" stroke-width="4"/>${T(50, 44, "10m", 22)}`),
  C27: () => circ(`<path d="M30 20l8 10M70 20l-8 10M30 80l8-10M70 80l-8-10" stroke="${K}" stroke-width="4"/>${T(50, 60, "2,3m", 24)}`),
  C29: () => circ(`<path d="M50 12l-8 10h16zM50 88l-8-10h16z" fill="${K}"/>${T(50, 60, "3,5m", 24)}`),
  C31a: () => circ(arrow("upLeft", K) + bar(), .75), C31b: () => circ(arrow("upRight", K) + bar(), .75),
  C33: () => circ(`<path d="M66 84V44c0-14-10-22-22-22S22 30 22 44v6h-8l14 18 14-18h-8v-6c0-6 4-10 8-10s8 4 8 10v40z" fill="${K}"/>` + bar(), .75),
  C35: () => circ(`<g transform="translate(-22,0) scale(.62) translate(30,30)">${P.carTop(R)}</g><g transform="translate(20,0) scale(.62) translate(30,30)">${P.carTop(K)}</g>`, 1),
  C37: () => svg(`<circle cx="50" cy="50" r="45" fill="${W}" stroke="${K}" stroke-width="2"/><g transform="translate(-22,0) scale(.62) translate(30,30)">${P.carTop(G)}</g><g transform="translate(20,0) scale(.62) translate(30,30)">${P.carTop(G)}</g>${greyBars}`),
  C39: () => circ(`<g transform="translate(-24,0) scale(.55) translate(20,40)">${P.truck(R)}</g><g transform="translate(24,0) scale(.55) translate(20,40)">${P.car(K)}</g>`, 1),
  C41: () => svg(`<circle cx="50" cy="50" r="45" fill="${W}" stroke="${K}" stroke-width="2"/><g transform="translate(-24,0) scale(.55) translate(20,40)">${P.truck(G)}</g><g transform="translate(24,0) scale(.55) translate(20,40)">${P.car(G)}</g>${greyBars}`),
  C43: (v = 50) => circ(T(50, 64, v, 40), 1), C45: (v = 50) => svg(`<circle cx="50" cy="50" r="45" fill="${W}" stroke="${K}" stroke-width="2"/>${T(50, 64, v, 40, G)}${greyBars}`),
  C46: () => svg(`<circle cx="50" cy="50" r="45" fill="${W}" stroke="${K}" stroke-width="2"/>${greyBars}`),
  C47: () => circ(T(50, 58, "DOUANE", 15) + `<path d="M24 64h52" stroke="${R}" stroke-width="4"/>`, 1),
  // obligation
  D1: () => blueC(arrow("up")), D3: () => blueC(`<path d="M34 86V50l-14 2 20-32 20 32-14-2v36z" fill="${W}" transform="translate(-6,0) scale(.9)"/><path d="M60 86V50l-14 2 20-32 20 32-14-2v36z" fill="${W}" transform="translate(10,0) scale(.9)"/>`),
  D4: () => blueC(arrow("right") + `<rect x="30" y="64" width="22" height="14" fill="${O}" stroke="${W}" stroke-width="2"/>`),
  D5: () => blueC(`<g fill="none" stroke="${W}" stroke-width="9"><path d="M30 38a24 24 0 0 1 32-14"/><path d="M72 46a24 24 0 0 1-10 30"/><path d="M42 78a24 24 0 0 1-18-26"/></g><path d="M58 14l12 12-16 4zM70 78l-16 2 8-14zM16 42l10-12 6 14z" fill="${W}"/>`),
  D7: () => blueC(P.bike(W)), D9: () => blueC(`<g transform="translate(0,-18) scale(.6) translate(34,30)">${P.ped(W)}</g><path d="M14 50h72" stroke="${W}" stroke-width="3"/><g transform="translate(0,18) scale(.6) translate(34,30)">${P.bike(W)}</g>`),
  D10: () => blueC(`<g transform="translate(-20,0) scale(.6) translate(34,30)">${P.ped(W)}</g><path d="M50 12v76" stroke="${W}" stroke-width="3"/><g transform="translate(20,0) scale(.5) translate(50,50)">${P.bike(W)}</g>`),
  D11: () => blueC(P.ped(W)), D13: () => blueC(P.rider(W)),
  // stationnement
  E1: () => svg(`<circle cx="50" cy="50" r="45" fill="${B}" stroke="${R}" stroke-width="9"/><path d="M20 20l60 60" stroke="${R}" stroke-width="9"/>`),
  E3: () => svg(`<circle cx="50" cy="50" r="45" fill="${B}" stroke="${R}" stroke-width="9"/><path d="M20 20l60 60M80 20L20 80" stroke="${R}" stroke-width="9"/>`),
  E5: () => svg(`<circle cx="50" cy="50" r="45" fill="${B}" stroke="${R}" stroke-width="9"/><path d="M20 20l60 60" stroke="${R}" stroke-width="9"/>${T(34, 66, "I", 26, W)}`),
  E7: () => svg(`<circle cx="50" cy="50" r="45" fill="${B}" stroke="${R}" stroke-width="9"/><path d="M20 20l60 60" stroke="${R}" stroke-width="9"/>${T(34, 66, "II", 24, W)}`),
  E9a: () => sq(T(50, 80, "P", 92, W), 1),
  E9b: () => sq(T(50, 58, "P", 58, W) + `<g transform="translate(0,26) scale(.4) translate(75,75)">${P.car(W)}</g>`, 1),
  E9c: () => sq(T(50, 58, "P", 58, W) + `<g transform="translate(0,26) scale(.4) translate(75,75)">${P.truck(W)}</g>`, 1),
  E9d: () => sq(T(50, 58, "P", 58, W) + `<g transform="translate(0,26) scale(.4) translate(75,75)">${P.bus(W)}</g>`, 1),
  E9e: () => sq(T(36, 62, "P", 52, W) + `<rect x="62" y="20" width="14" height="60" fill="${W}"/><rect x="64" y="34" width="10" height="20" fill="${B}"/>`, 1),
  E9f: () => sq(T(36, 62, "P", 52, W) + `<rect x="66" y="20" width="12" height="60" fill="${W}"/><rect x="60" y="34" width="12" height="20" fill="${W}" stroke="${B}" stroke-width="2"/>`, 1),
  E9g: () => sq(T(36, 62, "P", 52, W) + `<rect x="72" y="20" width="8" height="60" fill="${W}"/><rect x="56" y="34" width="12" height="20" fill="${W}"/>`, 1),
  E9h: () => sq(T(50, 58, "P", 58, W) + `<g transform="translate(0,26) scale(.4) translate(75,75)">${P.caravan(W)}</g>`, 1),
  E9i: () => sq(T(50, 58, "P", 58, W) + `<g transform="translate(0,26) scale(.4) translate(75,75)">${P.moto(W)}</g>`, 1),
  E9j: () => sq(T(50, 52, "P", 50, W) + T(50, 72, "7h30-18h", 12, W, 800) + `<g transform="translate(0,30) scale(.3) translate(115,110)">${P.bike(W)}</g>`, 1),
  E11: () => rect(T(50, 24, "Stationnement", 11, K, 800) + T(50, 40, "semi-mensuel", 11, K, 800) + T(50, 56, "1-15 · 16-31", 10, K, 700), 64, W),
  // indication
  F1a: () => rect(T(50, 40, "Ixelles", 22, K), 64, W), F1b: () => rect(T(50, 34, "Ixelles", 20, K) + T(50, 52, "Région de Bruxelles-Capitale", 7, K, 700), 64, W),
  F3a: () => rect(T(50, 40, "Ixelles", 22, K) + `<path d="M8 56L92 8" stroke="${R}" stroke-width="5"/>`, 64, W),
  F3b: () => rect(T(50, 34, "Ixelles", 20, K) + T(50, 52, "Région de Bruxelles-Capitale", 7, K, 700) + `<path d="M8 56L92 8" stroke="${R}" stroke-width="5"/>`, 64, W),
  F4a: () => rect(T(50, 22, "ZONE", 14, K) + `<circle cx="50" cy="52" r="16" fill="${W}" stroke="${R}" stroke-width="4"/>${T(50, 59, "30", 18, K)}`, 78, W),
  F4b: () => rect(T(50, 22, "ZONE", 14, G) + `<circle cx="50" cy="52" r="16" fill="${W}" stroke="${G}" stroke-width="4"/>${T(50, 59, "30", 18, G)}<path d="M10 74L90 6" stroke="${K}" stroke-width="3"/>`, 78, W),
  F5: () => sq(P.highway()), F7: () => sq(P.highway() + bar()), F8: () => sq(P.tunnel()), F9: () => sq(P.car(W)), F11: () => sq(P.car(W) + bar()),
  F12a: () => sq(`<rect x="10" y="10" width="80" height="80" fill="${W}"/><g transform="translate(50,50) scale(.9) translate(-50,-50)"><path d="M14 64h72" stroke="${B}" stroke-width="3"/><path d="M18 64V40l12-10 12 10v24z" fill="${B}"/><g transform="translate(-8,6) scale(.4) translate(90,40)">${P.ped(B)}</g><g transform="translate(16,8)">${P.child(B).replace(/fill="[^"]+"/, `fill="${B}"`)}</g><g transform="translate(8,24) scale(.3) translate(140,60)">${P.car(B)}</g></g>`, 1),
  F12b: () => sq(`<rect x="10" y="10" width="80" height="80" fill="${W}"/><g transform="translate(50,50) scale(.9) translate(-50,-50)"><path d="M14 64h72" stroke="${G}" stroke-width="3"/><path d="M18 64V40l12-10 12 10v24z" fill="${G}"/><g transform="translate(16,8)">${P.child(G).replace(/fill="[^"]+"/, `fill="${G}"`)}</g></g><path d="M14 86L86 14" stroke="${R}" stroke-width="6"/>`, 1),
  F13: () => rect(`<g transform="translate(-28,-12) scale(.5) translate(30,30)">${arrow("upLeft")}</g><g transform="translate(0,-12) scale(.5) translate(50,30)">${arrow("up")}</g><g transform="translate(28,-12) scale(.5) translate(70,30)">${arrow("upRight")}</g>`, 70),
  F14: () => sq(`<rect x="10" y="10" width="80" height="80" fill="${W}"/><path d="M14 28h72M14 76h72" stroke="${K}" stroke-width="4"/><g transform="translate(50,52) scale(.45) translate(-50,-50)">${P.bike(K)}</g>`, 1),
  F15: () => rect(`<path d="M30 60V20M50 60V20M70 60V20" stroke="${W}" stroke-width="6"/><path d="M30 10l-8 12h16zM50 10l-8 12h16zM70 10l-8 12h16z" fill="${W}"/>`, 70),
  F17: () => sq(`<path d="M34 12v76M66 12v76" stroke="${W}" stroke-width="3"/>` + `<g transform="translate(-30,0) scale(.35) translate(90,90)">${arrow("up")}</g><g transform="translate(0,0) scale(.5) translate(50,50)">${P.bus(W)}</g><g transform="translate(30,0) scale(.35) translate(0,90)">${arrow("up")}</g>`, 1),
  F18: () => sq(`<path d="M30 12v76M70 12v76" stroke="${W}" stroke-width="5"/><g transform="translate(50,50) scale(.55) translate(-50,-50)">${P.tram(W)}</g>`, 1),
  F19: () => rect(`<path d="M14 21h54V11l20 14-20 14V29H14z" fill="${W}"/>`, 50), F21: () => blueC(`<path d="M38 70l-14-14 14-14M62 70l14-14-14-14" stroke="${W}" stroke-width="7" fill="none"/><rect x="40" y="26" width="20" height="50" fill="${W}"/>`),
  F23a: () => rect(T(50, 42, "N4", 28, K), 60, W), F23b: () => rect(T(50, 42, "A12", 28, W), 60, B),
  F23c: () => rect(T(50, 42, "E40", 28, W), 60, "#2fa84f"), F23d: () => rect(T(50, 42, "R0", 28, W), 60, B),
  F25: () => rect(T(40, 28, "Bruxelles", 13, W) + T(40, 48, "Leuven", 13, W) + `<path d="M82 52V22l-7 9M82 14l-8 12h16z" fill="${W}"/><path d="M82 56V22" stroke="${W}" stroke-width="5"/>`, 64),
  F27: () => rect(T(50, 24, "Namur  ↑", 13, W) + T(50, 44, "Liège  →", 13, W), 64),
  F29: () => rect(T(46, 40, "Mons 12", 16, K) + `<path d="M84 32l10 6-10 6z" fill="${K}"/>`, 64, W),
  F31: () => rect(T(46, 40, "Gent 30", 16, W) + `<path d="M84 32l10 6-10 6z" fill="${W}"/>`, 64, B),
  F33a: () => rect(T(46, 40, "Université", 14, K) + `<path d="M84 32l10 6-10 6z" fill="${K}"/>`, 64, W),
  F33b: () => rect(T(46, 40, "Vallée de la Meuse", 10, W) + `<path d="M84 32l10 6-10 6z" fill="${W}"/>`, 64, "#6b4a2b"),
  F33c: () => rect(T(46, 40, "Château", 14, W) + `<path d="M84 32l10 6-10 6z" fill="${W}"/>`, 64, "#6b4a2b"),
  F34a: () => rect(T(46, 40, "Police", 14, W) + `<path d="M84 32l10 6-10 6z" fill="${W}"/>`, 64, B),
  F34b: () => rect(T(46, 40, "Itinéraire poids lourds", 9, K) + `<path d="M84 32l10 6-10 6z" fill="${K}"/>`, 64, W),
  F34c: () => rect(T(46, 40, "Abbaye", 14, W) + `<path d="M84 32l10 6-10 6z" fill="${W}"/>`, 64, "#6b4a2b"),
  F35: () => rect(T(46, 40, "Musée", 14, W) + `<path d="M84 32l10 6-10 6z" fill="${W}"/>`, 64, "#6b4a2b"),
  F37: () => rect(T(46, 40, "Camping", 14, W) + `<path d="M84 32l10 6-10 6z" fill="${W}"/>`, 64, B),
  F39: () => rect(T(50, 24, "Déviation", 14, K) + T(50, 46, "→ Mons", 14, K), 64, Y),
  F41: () => rect(T(46, 40, "Déviation", 14, K) + `<path d="M84 32l10 6-10 6z" fill="${K}"/>`, 64, Y),
  F43: () => rect(T(50, 40, "Hamme", 22, W), 64, B),
  F45: () => sq(`<path d="M50 88V32" stroke="${W}" stroke-width="16"/><path d="M24 26h52" stroke="${R}" stroke-width="14"/>`),
  F45b: () => sq(`<path d="M50 88V40" stroke="${W}" stroke-width="16"/><path d="M24 34h52" stroke="${R}" stroke-width="12"/><g transform="translate(0,-28) scale(.3) translate(60,50)">${P.ped(W)}</g><g transform="translate(26,-28) scale(.3) translate(60,50)">${P.bike(W)}</g>`),
  F47: () => rect(T(50, 30, "FIN", 16, K) + T(50, 48, "des travaux", 12, K, 800), 64, W),
  F49: () => sq(`<path d="M50 12L88 84H12z" fill="${W}"/><g transform="translate(50,56) scale(.5) translate(-50,-50)">${P.ped(K)}</g><path d="M22 84h56" stroke="${K}" stroke-width="3" stroke-dasharray="6 4"/>`, 1),
  F50: () => sq(`<path d="M50 12L88 84H12z" fill="${W}"/><g transform="translate(50,60) scale(.42) translate(-50,-50)">${P.bike(K)}</g>`, 1),
  F50bis: () => rect(`<g transform="translate(-20,-18) scale(.4) translate(40,60)">${P.bike(K)}</g>${T(70, 44, "↶ ↷", 18, K)}`, 64, W),
  F51: () => sq(P.underpass()),
  F52: () => rect(`<g transform="translate(0,-14) scale(.6) translate(30,20)">${P.exit()}</g>`, 70, "#2fa84f"),
  F52bis: () => rect(`<g transform="translate(-24,-14) scale(.5) translate(30,20)">${P.exit()}</g>${T(72, 42, "150 m", 14, W)}`, 70, "#2fa84f"),
  F53: () => sq(P.hospitalH(), .9), F55: () => sq(P.redcross(), .9), F56: () => sq(P.extinct(), .9),
  F57: () => rect(P.water().replace(/M12 40[^"]+/, "M6 24c8-8 14 8 22 0s14 8 22 0 14 8 22 0 14 8 22 0M6 42c8-8 14 8 22 0s14 8 22 0 14 8 22 0 14 8 22 0") + T(50, 58, "L’Ourthe", 11, W), 64),
  F59: () => sq(T(50, 80, "P", 92, W), 1), F60: () => sq(`<path d="M10 36L50 12l40 24" fill="none" stroke="${W}" stroke-width="6"/>` + T(50, 86, "P", 72, W), 1),
  F61: () => sq(`<rect x="12" y="12" width="76" height="76" fill="${W}"/><g transform="translate(50,50) scale(.8) translate(-50,-50)">${P.phone(K)}</g>`, 1),
  F62: () => sq(`<rect x="12" y="12" width="76" height="76" fill="${W}"/><g transform="translate(50,50) scale(.8) translate(-50,-50)">${P.phone(K)}</g>${T(70, 36, "SOS", 12, R)}`, 1),
  F63: () => sq(`<rect x="12" y="12" width="76" height="76" fill="${W}"/><g transform="translate(50,50) scale(.8) translate(-50,-50)">${P.fuel(K).replace(`fill="${B}"`, `fill="${W}"`)}</g>`, 1),
  F65: () => sq(`<rect x="12" y="12" width="76" height="76" fill="${W}"/><g transform="translate(50,50) scale(.8) translate(-50,-50)">${P.bed(K)}</g>`, 1),
  F67: () => sq(`<rect x="12" y="12" width="76" height="76" fill="${W}"/><g transform="translate(50,50) scale(.8) translate(-50,-50)">${P.fork(K)}</g>`, 1),
  F69: () => sq(`<rect x="12" y="12" width="76" height="76" fill="${W}"/><g transform="translate(50,50) scale(.8) translate(-50,-50)">${P.cup(K)}</g>`, 1),
  F71: () => sq(`<rect x="12" y="12" width="76" height="76" fill="${W}"/><g transform="translate(50,50) scale(.8) translate(-50,-50)">${P.tent(K).replace(`fill="${B}"`, `fill="${W}"`)}</g>`, 1),
  F73: () => sq(`<rect x="12" y="12" width="76" height="76" fill="${W}"/><g transform="translate(50,50) scale(.8) translate(-50,-50)">${P.caravan(K).replace(`fill="${B}"`, `fill="${W}"`)}</g>`, 1),
  F75: () => sq(`<rect x="12" y="12" width="76" height="76" fill="${W}"/><g transform="translate(50,50) scale(.8) translate(-50,-50)">${P.hostel(K).replace(`fill="${B}"`, `fill="${W}"`)}</g>`, 1),
  F77: () => sq(`<rect x="12" y="12" width="76" height="76" fill="${W}"/><g transform="translate(50,50) scale(.8) translate(-50,-50)">${P.info(K)}</g>`, 1),
  F79: () => rect(`<path d="M30 60V24M50 60V24M70 60V36l-10-14" stroke="${K}" stroke-width="7" fill="none"/><path d="M30 12l-8 12h16zM50 12l-8 12h16z" fill="${K}"/><path d="M64 18l4 18-14-8z" fill="${R}"/>`, 70, Y),
  F81: () => rect(`<path d="M40 62V44c0-10 20-10 20-20v-6" stroke="${K}" stroke-width="7" fill="none"/><path d="M60 8l-8 12h16z" fill="${K}"/>`, 70, Y),
  F83: () => rect(`<path d="M30 62V40l40-20v-6M70 62V40" stroke="${K}" stroke-width="7" fill="none"/><path d="M70 6l-8 12h16z" fill="${K}"/>`, 70, Y),
  F85: () => sq(`<path d="M38 84V26" stroke="${W}" stroke-width="7"/><path d="M38 14l-10 16h20z" fill="${W}"/><path d="M62 16v58" stroke="${R}" stroke-width="7"/><path d="M62 86l-10-16h20z" fill="${R}"/>`),
  F87: () => sq(`<path d="M50 12L88 84H12z" fill="${W}"/><g transform="translate(50,62) scale(.55) translate(-50,-50)">${P.bump(K)}</g>`, 1),
  F89: () => rect(`<path d="M30 64V14M50 64V14M70 64V14" stroke="${W}" stroke-width="5"/><g transform="translate(58,6) scale(.22)"><path d="M50 4L97 88H3z" fill="${W}" stroke="${R}" stroke-width="9"/></g>`, 70),
  F91: () => rect(`<path d="M30 64V14M50 64V14M70 64V14" stroke="${W}" stroke-width="5"/><g transform="translate(58,20) scale(.22)"><circle cx="50" cy="50" r="45" fill="${W}" stroke="${R}" stroke-width="10"/></g>`, 70),
  F93: () => sq(P.radio() + T(50, 92, "FM", 14, W), .9), F95: () => sq(`<path d="M14 84L78 20" stroke="${W}" stroke-width="10"/><path d="M60 50l20 20" stroke="${Y}" stroke-width="10"/>`),
  F97: () => rect(`<path d="M30 64V14M50 64V36l20-22" stroke="${K}" stroke-width="7" fill="none"/>`, 70, Y),
  F98: () => rect(T(50, 40, "Garage", 18, W), 64, B),
  F99a: () => rect(`<g transform="translate(-30,-16) scale(.45) translate(34,30)">${P.ped(W)}</g><g transform="translate(-2,-16) scale(.45) translate(50,40)">${P.bike(W)}</g><g transform="translate(28,-16) scale(.45) translate(60,30)">${P.rider(W)}</g>`, 70, "#2fa84f"),
  F99b: () => rect(`<g transform="translate(-24,-16) scale(.45) translate(34,30)">${P.ped(W)}</g><path d="M50 8v56" stroke="${W}" stroke-width="3"/><g transform="translate(20,-16) scale(.45) translate(50,40)">${P.bike(W)}</g>`, 70, "#2fa84f"),
  F99c: () => rect(`<g transform="translate(-30,-16) scale(.4) translate(34,30)">${P.ped(W)}</g><g transform="translate(-4,-16) scale(.4) translate(50,40)">${P.bike(W)}</g><g transform="translate(24,-16) scale(.4) translate(60,40)">${P.tractor(W)}</g>`, 70, "#2fa84f"),
  F101a: () => rect(`<g transform="translate(-30,-16) scale(.45) translate(34,30)">${P.ped(W)}</g><g transform="translate(-2,-16) scale(.45) translate(50,40)">${P.bike(W)}</g><path d="M6 64L94 6" stroke="${R}" stroke-width="5"/>`, 70, "#2fa84f"),
  F101b: () => rect(`<g transform="translate(-24,-16) scale(.45) translate(34,30)">${P.ped(W)}</g><path d="M50 8v56" stroke="${W}" stroke-width="3"/><g transform="translate(20,-16) scale(.45) translate(50,40)">${P.bike(W)}</g><path d="M6 64L94 6" stroke="${R}" stroke-width="5"/>`, 70, "#2fa84f"),
  F101c: () => rect(`<g transform="translate(-30,-16) scale(.4) translate(34,30)">${P.ped(W)}</g><g transform="translate(24,-16) scale(.4) translate(60,40)">${P.tractor(W)}</g><path d="M6 64L94 6" stroke="${R}" stroke-width="5"/>`, 70, "#2fa84f"),
  F103: () => rect(`<rect x="8" y="8" width="84" height="54" fill="${W}"/>${T(50, 22, "ZONE", 12, K)}<g transform="translate(-10,0) scale(.38) translate(80,80)">${P.ped(K)}</g><g transform="translate(14,4) scale(.32) translate(90,90)">${P.kids(K)}</g>`, 70),
  F105: () => rect(`<rect x="8" y="8" width="84" height="54" fill="${W}"/>${T(50, 22, "ZONE", 12, G)}<g transform="translate(-10,0) scale(.38) translate(80,80)">${P.ped(G)}</g><path d="M8 62L92 8" stroke="${R}" stroke-width="5"/>`, 70),
  F111: () => rect(`<rect x="8" y="8" width="84" height="64" fill="${W}"/>${T(50, 24, "ZONE", 12, K)}<g transform="translate(-14,6) scale(.4) translate(60,60)">${P.bike(K)}</g><g transform="translate(20,10) scale(.3) translate(90,90)">${P.car(K)}</g>`, 80, B),
  F113: () => rect(`<rect x="8" y="8" width="84" height="64" fill="${W}"/>${T(50, 24, "ZONE", 12, G)}<g transform="translate(-14,6) scale(.4) translate(60,60)">${P.bike(G)}</g><path d="M8 72L92 8" stroke="${R}" stroke-width="5"/>`, 80, B),
  F117: () => rect(`<rect x="8" y="8" width="84" height="64" fill="${W}"/>${T(50, 22, "ZONE", 12, K)}<g transform="translate(50,48) scale(.42) translate(-50,-50)">${P.lez()}</g>`, 80, B),
  F118: () => rect(`<rect x="8" y="8" width="84" height="64" fill="${W}"/>${T(50, 22, "ZONE", 12, G)}<g transform="translate(50,48) scale(.42) translate(-50,-50)">${P.lez()}</g><path d="M8 72L92 8" stroke="${R}" stroke-width="5"/>`, 80, B),
  F119: () => rect(`<rect x="8" y="8" width="84" height="64" fill="${W}"/>${T(50, 22, "ZONE", 12, K)}<g transform="translate(50,48) scale(.38) translate(-50,-50)">${P.plane(K)}</g>`, 80, B),
  F120: () => rect(`<rect x="8" y="8" width="84" height="64" fill="${W}"/>${T(50, 22, "ZONE", 12, G)}<g transform="translate(50,48) scale(.38) translate(-50,-50)">${P.plane(G)}</g><path d="M8 72L92 8" stroke="${R}" stroke-width="5"/>`, 80, B),
};

export function signSVG(code, label) {
  const f = D[code];
  if (!f) return "";
  return f().replace('role="img">', `role="img" aria-label="${label ? label.replace(/"/g, "&quot;") : "Panneau " + code}">`);
}
export const drawable = code => !!D[code];

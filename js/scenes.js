// Schémas de carrefours vus du dessus. Circulation à droite. Ta voiture est rouge et arrive toujours du bas.
import { signSVG } from "./signs.js";
import { DIAGRAMS } from "./diagrams.js";

const ROT = { s: 0, w: 1, n: 2, e: 3 };
const rot = (x, y, k) => { for (let i = 0; i < k; i++) { const nx = 100 - (y - 100), ny = 100 + (x - 100); x = nx; y = ny; } return [x, y]; };
const PATHS = { s: "M112 140 L112 6", l: "M112 140 Q112 88 60 88 L6 88", r: "M112 140 Q112 112 140 112 L194 112" };
const rotPath = (d, k) => d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, (_, x, y) => rot(+x, +y, k).join(" "));

function vehicle(kind, color) {
  const body = {
    car: `<rect x="-7" y="-12" width="14" height="24" rx="4" fill="${color}" stroke="#fff" stroke-width="1.5"/><rect x="-5" y="-8" width="10" height="5" rx="1" fill="#cfe0f7"/>`,
    truck: `<rect x="-8" y="-17" width="16" height="34" rx="2" fill="${color}" stroke="#fff" stroke-width="1.5"/><rect x="-6" y="-15" width="12" height="7" fill="#cfe0f7"/>`,
    tram: `<rect x="-8" y="-26" width="16" height="52" rx="5" fill="#f6c500" stroke="#141a24" stroke-width="1.5"/><rect x="-6" y="-23" width="12" height="6" fill="#cfe0f7"/>`,
    tractor: `<rect x="-7" y="-10" width="14" height="20" rx="2" fill="#2f8f46" stroke="#fff" stroke-width="1.5"/><rect x="-9" y="2" width="4" height="9" fill="#141a24"/><rect x="5" y="2" width="4" height="9" fill="#141a24"/>`,
    bike: `<rect x="-2" y="-9" width="4" height="18" rx="2" fill="#141a24"/><circle cx="0" cy="0" r="4" fill="${color}"/>`,
    amb: `<rect x="-7" y="-13" width="14" height="26" rx="3" fill="#fff" stroke="#d7262e" stroke-width="2"/><path d="M0 -4v8M-4 0h8" stroke="#d7262e" stroke-width="2.5"/><rect x="-6" y="-12" width="12" height="3" fill="#2a6de0"/>`,
  };
  return body[kind] || body.car;
}

function placeVehicle(v, i, isMe) {
  const k = ROT[v.from] ?? 0;
  let [x, y] = rot(112, v.kind === "tram" ? 160 : 158, k);
  if (v.lane === "right") [x, y] = rot(130, 150, k);
  const ang = [0, 90, 180, 270][k];
  const color = isMe ? "#d7262e" : ["#1f4e9c", "#4a5568", "#6b4a2b"][i % 3];
  const path = v.to ? `<path d="${rotPath(v.lane === "right" ? "M130 136 L130 6" : PATHS[v.to], k)}" fill="none" stroke="${isMe ? "#d7262e" : "#1f4e9c"}" stroke-width="3" stroke-dasharray="6 5" marker-end="url(#ah${isMe ? "r" : "b"})" opacity=".9"/>` : "";
  const label = v.label || (isMe ? "Toi" : "");
  const [lx, ly] = v.lane === "right" ? rot(154, 132, k) : rot(130, 178, k);
  return { path, body: `<g transform="translate(${x} ${y}) rotate(${ang})">${vehicle(v.kind || "car", color)}</g>`, label: label ? `<g><rect x="${lx - 15}" y="${ly - 9}" width="30" height="16" rx="4" fill="#fff" stroke="#141a24" stroke-width="1"/><text x="${lx}" y="${ly + 3}" text-anchor="middle" font-size="10" font-weight="800" font-family="Overpass,sans-serif" fill="#141a24">${label}</text></g>` : "" };
}

function signAt(arm, code) {
  const [x, y] = rot(146, 140, ROT[arm]);
  const inner = signSVG(code).replace("<svg ", `<svg x="${x - 11}" y="${y - 11}" width="22" height="22" `);
  return `<rect x="${x - 13}" y="${y - 13}" width="26" height="26" rx="3" fill="#fff" opacity=".85"/>${inner}`;
}

export function sceneSVG(sc, desc) {
  if (DIAGRAMS[sc.type]) return DIAGRAMS[sc.type](sc);
  const defs = `<defs><marker id="ahr" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#d7262e"/></marker><marker id="ahb" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#1f4e9c"/></marker></defs>`;
  let ground = `<rect width="200" height="200" fill="#9cc58a"/>`;
  if (sc.type === "round") {
    ground += `<rect x="75" y="0" width="50" height="200" fill="#5b616b"/><rect x="0" y="75" width="200" height="50" fill="#5b616b"/><circle cx="100" cy="100" r="62" fill="#5b616b"/><circle cx="100" cy="100" r="28" fill="#9cc58a" stroke="#fff" stroke-width="2"/>`;
    const me = `<g transform="translate(112 175)">${vehicle("car", "#d7262e")}</g><g><rect x="127" y="170" width="30" height="16" rx="4" fill="#fff" stroke="#141a24"/><text x="142" y="182" text-anchor="middle" font-size="10" font-weight="800" font-family="Overpass,sans-serif">Toi</text></g>`;
    const POS = { "in-w": [56, 128, 135], "in-e": [146, 76, -45], "in-n": [80, 56, 225] };
    const others = (sc.cars || []).map(c => { const [x, y, a] = POS[c.pos] || POS["in-w"]; return `<g transform="translate(${x} ${y}) rotate(${a})">${vehicle("car", "#1f4e9c")}</g><g><rect x="${x - 15}" y="${y - 30}" width="30" height="16" rx="4" fill="#fff" stroke="#141a24"/><text x="${x}" y="${y - 18}" text-anchor="middle" font-size="10" font-weight="800" font-family="Overpass,sans-serif">${c.label}</text></g>`; }).join("");
    const signs = signAt("s", "B1") + signSVG("D5").replace("<svg ", '<svg x="86" y="86" width="28" height="28" ');
    return `<svg viewBox="0 0 200 200" role="img" aria-label="${desc || "Schéma de rond-point"}" class="scene">${defs}${ground}<path d="M100 162v-24" stroke="#fff" stroke-width="2" stroke-dasharray="6 5"/><path d="M100 0v38M100 162v38M0 100h38M162 100h38" stroke="#fff" stroke-width="2" stroke-dasharray="6 5"/>${signs}${others}${me}</svg>`;
  }
  ground += `<rect x="75" y="0" width="50" height="200" fill="#5b616b"/><rect x="0" y="75" width="200" height="50" fill="#5b616b"/>`;
  if ((sc.cars || []).some(c => c.lane === "right")) ground += `<rect x="126" y="125" width="10" height="75" fill="#c96a5a"/><rect x="126" y="0" width="10" height="75" fill="#c96a5a"/>`;
  if (sc.dirt) { const k = ROT[sc.dirt]; const [x1, y1] = rot(75, 125, k), [x2, y2] = rot(125, 200, k); ground += `<rect x="${Math.min(x1, x2)}" y="${Math.min(y1, y2)}" width="${Math.abs(x2 - x1)}" height="${Math.abs(y2 - y1)}" fill="#a07a4e"/>`; }
  let rails = "";
  const tram = (sc.cars || []).find(c => c.kind === "tram");
  if (tram) { const c = { s: 112, n: 88, w: 112, e: 88 }[tram.from]; rails = (tram.from === "s" || tram.from === "n") ? `<path d="M${c - 4} 0v200M${c + 4} 0v200" stroke="#2b2f36" stroke-width="2"/>` : `<path d="M0 ${c - 4}h200M0 ${c + 4}h200" stroke="#2b2f36" stroke-width="2"/>`; }
  const lights = sc.lights ? ["s", "n", "e", "w"].map(a => { const [x, y] = rot(130, 132, ROT[a]); return `<rect x="${x - 4}" y="${y - 9}" width="8" height="18" rx="2" fill="#141a24"/><circle cx="${x}" cy="${y + 4}" r="2.6" fill="#2fa84f"/>`; }).join("") : "";
  const signs = Object.entries(sc.signs || {}).map(([arm, code]) => signAt(arm, code)).join("");
  const all = [...(sc.cars || []).map((c, i) => placeVehicle(c, i, false)), placeVehicle(sc.me, 0, true)];
  return `<svg viewBox="0 0 200 200" role="img" aria-label="${desc || "Schéma de carrefour"}" class="scene">${defs}${ground}<path d="M100 0v75M100 125v75M0 100h75M125 100h75" stroke="#fff" stroke-width="2" stroke-dasharray="7 6"/>${rails}${lights}${signs}${all.map(v => v.path).join("")}${all.map(v => v.body).join("")}${all.map(v => v.label).join("")}</svg>`;
}

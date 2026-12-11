# Assemble le contenu v3 : content/course.json, content/questions.json, content/signs.json
# Lancer : python3 tools/build_v3.py
import json, pathlib, random, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools/content"))
from lib import CHECKED, S, p, chapter
import m1, m2, m3, m4, m5, m6, m7

old_q = json.loads((ROOT / "tools/legacy_questions.json").read_text())["questions"]
old_t = {t["id"]: t for t in json.loads((ROOT / "tools/legacy_themes.json").read_text())["themes"]}

# Modules 4 à 13 : en attente de réécriture. Chapitre provisoire construit à partir des anciennes règles vérifiées.
LATER = [
 ("m8", "Usagers vulnérables", "Piétons, cyclistes, enfants, transports en commun.", ["vul"]),
 ("m9", "Alcool, drogues et comportement", "État du conducteur, distraction, fatigue.", []),
 ("m10", "Sécurité du véhicule et documents", "Ceinture, éclairage, équipement, papiers.", []),
 ("m11", "Accidents et urgences", "Panne, accident, premiers gestes.", []),
 ("m12", "Infractions et sanctions", "Les quatre degrés et leurs conséquences.", []),
 ("m13", "Conduite défensive et environnement", "Anticiper, adhérence, météo, conduite économe.", []),
]
THEME_TO = {"vit": "m4", "dep": "m5", "stat": "m6", "auto": "m7", "vul": "m8"}
COND_TO = {"cond-1": "m9", "cond-2": "m9", "cond-4": "m9", "cond-3": "m10", "cond-5": "m10", "cond-6": "m10", "cond-8": "m10", "cond-9": "m10", "cond-7": "m13", "cond-10": "m7"}
LEG_CH = {"sig-1": "m2c1", "sig-2": "m2c1", "sig-3": "m2c1", "sig-4": "m2c2", "sig-5": "m2c3", "sig-6": "m2c3", "sig-7": "m2c3", "sig-8": "m2c11", "sig-9": "m2c11", "sig-10": "m2c3",
          "vit-1": "m4c1", "vit-2": "m4c1", "vit-3": "m4c1", "vit-4": "m4c1", "vit-5": "m4c1", "vit-6": "m4c1", "vit-7": "m4c2", "vit-8": "m4c1", "vit-9": "m4c1", "vit-10": "m4c3",
          **{f"dep-{i}": "m5c3" for i in range(1, 11)},
          "stat-1": "m6c1", "stat-2": "m6c1", "stat-3": "m6c1", "stat-4": "m6c2", "stat-5": "m6c2", "stat-6": "m6c3", "stat-7": "m6c2", "stat-8": "m6c3", "stat-9": "m6c2", "stat-10": "m6c1",
          "auto-1": "m7c1", "auto-2": "m7c1", "auto-3": "m7c2", "auto-4": "m7c6", "auto-5": "m7c1", "auto-6": "m7c1", "auto-7": "m7c1", "auto-8": "m7c1", "auto-9": "m7c1", "auto-10": "m7c2", "cond-10": "m7c4", "cond-9": "m7c6",
          "prio-1": "m3c1", "prio-2": "m3c2", "prio-3": "m3c2", "prio-4": "m3c4", "prio-5": "m3c6", "prio-6": "m3c6", "prio-7": "m3c5", "prio-8": "m3c8", "prio-9": "m3c5", "prio-10": "m3c2"}

def provisional(mid, themes, extra_rules):
    blocks = []
    for th in themes:
        for r in old_t[th]["rules"]:
            if r["status"] == "a_verifier": continue
            b = p(r["text"], *r["refs"]); b["status"] = r["status"]; blocks.append(b)
    for r in extra_rules: blocks.append(r)
    if not blocks: return []
    return [chapter(mid + "c0", "L’essentiel (version courte)", [S("rule", *blocks, title="Règles vérifiées")], status="provisoire")]

COND_RULES = {r["id"]: r for r in old_t["cond"]["rules"]}
def cr(i):
    r = COND_RULES[f"cond-r{i}"]; b = p(r["text"], *r["refs"]); b["status"] = r["status"]; return b
EXTRA = {"m9": [cr(1), cr(2)], "m10": [cr(3), cr(4), cr(5)], "m13": [cr(7)]}

modules = [{**m.MODULE, "chapters": m.CH} for m in (m1, m2, m3, m4, m5, m6, m7)]
for i, (mid, name, sub, th) in enumerate(LATER):
    modules.append({"id": mid, "n": 8 + i, "name": name, "sub": sub, "chapters": provisional(mid, th, EXTRA.get(mid, []))})

# Questions écrites à la main
qs = m1.QS + m2.QS + m3.QS + m4.QS + m5.QS + m6.QS + m7.QS

# Anciennes questions, reclassées (identifiants inchangés pour garder la progression)
for q in old_q:
    th = q["theme"]
    if q["id"] in LEG_CH: ch = LEG_CH[q["id"]]
    elif th == "cond": ch = COND_TO[q["id"]] + "c0"
    else: ch = THEME_TO[th] + "c0"
    n = dict(q); n.pop("theme")
    if q["id"] == "cond-9": n.update(status="verifie", refs=["art. 51.4"], sources=["AR1975"])
    n["ch"] = ch; n["mod"] = ch.split("c")[0]; n["type"] = "qcm"; n.setdefault("eo", []); n["lvl"] = 1
    qs.append(n)

# Questions générées à partir du catalogue de panneaux
rng = random.Random(42)
signs = []
for fam, lst in m2.SIGNS.items():
    for item in lst:
        code, name = item[0], item[1]
        note = item[2] if len(item) > 2 else ""
        signs.append({"code": code, "fam": fam, "name": name, "note": note, "refs": [m2.FAM_REF[fam]], "ch": m2.FAM_CH[fam]})
by_fam = {}
for s in signs: by_fam.setdefault(s["fam"], []).append(s)
for s in signs:
    others = [o for o in by_fam[s["fam"]] if o["code"] != s["code"] and o["name"].split(" (")[0] != s["name"].split(" (")[0]]
    d = rng.sample(others, 2)
    opts = [s["name"], d[0]["name"], d[1]["name"]]
    qs.append({"id": f"sign-{s['code']}", "ch": s["ch"], "mod": "m2", "type": "sign", "sign": s["code"], "q": "Que signifie ce panneau ?",
               "o": opts, "a": 0, "e": f"{s['code']} : {s['name']}." + (f" {s['note']}" if s["note"] else ""),
               "eo": [None, f"Ça, c’est le signal {d[0]['code']}.", f"Ça, c’est le signal {d[1]['code']}."],
               "g": 1 if s["code"] in m2.GRAVE else 0, "lvl": 1 if s["fam"] in "BC" else 2, "refs": s["refs"] + (["AR 2005, 3e degré"] if s["code"] in m2.GRAVE else []),
               "sources": ["AR1975"] + (["AR2005"] if s["code"] in m2.GRAVE else []), "status": "verifie", "checked": CHECKED, "code": "AR1975"})
# Questions inverses : choisir le bon panneau (familles B, C, E, priorité à l'examen)
for s in signs:
    if s["fam"] not in "BCE": continue
    others = [o for o in by_fam[s["fam"]] if o["code"] != s["code"]]
    d = rng.sample(others, 2)
    qs.append({"id": f"pick-{s['code']}", "ch": s["ch"], "mod": "m2", "type": "signpick", "q": f"Quel panneau signifie : « {s['name']} » ?",
               "o": [s["code"], d[0]["code"], d[1]["code"]], "a": 0, "e": f"C’est le {s['code']}." + (f" {s['note']}" if s["note"] else ""),
               "eo": [None, f"{d[0]['code']} : {d[0]['name']}.", f"{d[1]['code']} : {d[1]['name']}."],
               "g": 1 if s["code"] in m2.GRAVE else 0, "lvl": 2, "refs": s["refs"], "sources": ["AR1975"], "status": "verifie", "checked": CHECKED, "code": "AR1975"})

ids = [q["id"] for q in qs]
assert len(ids) == len(set(ids)), "identifiants en double"
chs = {c["id"] for m in modules for c in m["chapters"]}
bad = [q["id"] for q in qs if q["ch"] not in chs]
assert not bad, f"chapitre inconnu : {bad[:5]}"
for q in qs:
    assert 0 <= q["a"] < len(q["o"]), q["id"]

(ROOT / "content/course.json").write_text(json.dumps({"version": 3, "checked": CHECKED, "modules": modules}, ensure_ascii=False))
(ROOT / "content/questions.json").write_text(json.dumps({"version": 3, "questions": qs}, ensure_ascii=False))
(ROOT / "content/signs.json").write_text(json.dumps({"version": 1, "signs": signs}, ensure_ascii=False))
from collections import Counter
print("questions", len(qs), Counter(q["status"] for q in qs), Counter(q["type"] for q in qs))
print("par module", sorted(Counter(q["mod"] for q in qs if q["status"] == "verifie").items(), key=lambda x: int(x[0][1:])))
print("chapitres", len(chs), "panneaux", len(signs))

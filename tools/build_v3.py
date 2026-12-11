# Assemble le contenu : content/course.json, content/questions.json, content/signs.json, content/sources.json
# Lancer : python3 tools/build_v3.py
import json, pathlib, random, sys
from collections import Counter
ROOT = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / "tools/content"))
from lib import CHECKED
import m1, m2, m3, m4, m5, m6, m7, m8, m9, m10, m11, m12, m13
from legacy_eo import EO

MODS = [m1, m2, m3, m4, m5, m6, m7, m8, m9, m10, m11, m12, m13]
SOURCES = {
 "AR1975": {"title": "Arrêté royal du 1er décembre 1975 (Code de la route), texte consolidé", "url": "https://www.codedelaroute.be/fr/reglementation/1975120109~hra8v386pu"},
 "AR2005": {"title": "Arrêté royal du 30 septembre 2005 désignant les infractions par degré", "url": "https://www.codedelaroute.be/fr/reglementation/download/2005014182~5yjza0ajqn"},
 "LOI1968": {"title": "Loi du 16 mars 1968 relative à la police de la circulation routière", "url": "https://www.codedelaroute.be/fr/reglementation/download/1968031601~invynqx4tj"},
 "POLVIT": {"title": "Police.be : vitesse maximale hors autoroute et Régions", "url": "https://www.police.be/5337/node/20327"},
 "POLEQ": {"title": "Police.be : accessoires obligatoires dans la voiture", "url": "https://www.police.be/5998/fr/actualites/securite-les-accessoires-obligatoires"},
 "POLDOC": {"title": "Police.be : documents de bord requis lors d’un contrôle", "url": "https://www.police.be/5337/node/20377"},
 "BXLEXAM": {"title": "be.brussels : formation et examens du permis B", "url": "https://be.brussels/fr/transport-mobilite/permis-de-conduire-et-immatriculation/obtenir-son-permis/formation-la-conduite-et-examens-pour-le-permis-de-conduire-b"},
}

LEG_CH = {
 "sig-1": "m2c1", "sig-2": "m2c1", "sig-3": "m2c1", "sig-4": "m2c2", "sig-5": "m2c3", "sig-6": "m2c3", "sig-7": "m2c3", "sig-8": "m2c11", "sig-9": "m2c11", "sig-10": "m2c3",
 "prio-1": "m3c1", "prio-2": "m3c2", "prio-3": "m3c2", "prio-4": "m3c4", "prio-5": "m3c6", "prio-6": "m3c6", "prio-7": "m3c5", "prio-8": "m3c8", "prio-9": "m3c5", "prio-10": "m3c2",
 "vit-1": "m4c1", "vit-2": "m4c1", "vit-3": "m4c1", "vit-4": "m4c1", "vit-5": "m4c1", "vit-6": "m4c1", "vit-7": "m4c2", "vit-8": "m4c1", "vit-9": "m4c1", "vit-10": "m4c3",
 **{f"dep-{i}": "m5c3" for i in range(1, 11)},
 "stat-1": "m6c1", "stat-2": "m6c1", "stat-3": "m6c1", "stat-4": "m6c2", "stat-5": "m6c2", "stat-6": "m6c3", "stat-7": "m6c2", "stat-8": "m6c3", "stat-9": "m6c2", "stat-10": "m6c1",
 "auto-1": "m7c1", "auto-2": "m7c1", "auto-3": "m7c2", "auto-4": "m7c6", "auto-5": "m7c1", "auto-6": "m7c1", "auto-7": "m7c1", "auto-8": "m7c1", "auto-9": "m7c1", "auto-10": "m7c2",
 "vul-1": "m8c1", "vul-2": "m8c1", "vul-3": "m8c3", "vul-4": "m4c2", "vul-5": "m8c5", "vul-6": "m8c5", "vul-7": "m8c3", "vul-8": "m10c1", "vul-9": "m8c3", "vul-10": "m8c2",
 "cond-1": "m9c1", "cond-2": "m9c3", "cond-3": "m10c1", "cond-4": "m9c3", "cond-5": "m10c2", "cond-6": "m10c2", "cond-7": "m13c2", "cond-8": "m10c4", "cond-9": "m7c6", "cond-10": "m7c4",
}
FIX_STATUS = {
 "cond-9": dict(status="verifie", refs=["art. 51.4"], sources=["AR1975"]),
 "vul-9": dict(status="verifie", refs=["art. 77.6"], sources=["AR1975"]),
 "cond-8": dict(status="verifie", refs=["Police.be, accessoires obligatoires"], sources=["POLEQ"]),
}

modules = [{**m.MODULE, "chapters": m.CH} for m in MODS]
qs = [q for m in MODS for q in m.QS]

old_q = json.loads((ROOT / "tools/legacy_questions.json").read_text())["questions"]
for q in old_q:
    n = dict(q); n.pop("theme")
    n.update(FIX_STATUS.get(q["id"], {}))
    n["ch"] = LEG_CH[q["id"]]; n["mod"] = n["ch"].split("c")[0]; n["type"] = "qcm"; n["lvl"] = 1
    n["eo"] = [None] + EO[q["id"]]
    qs.append(n)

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
    g = s["code"] in m2.GRAVE
    qs.append({"id": f"sign-{s['code']}", "ch": s["ch"], "mod": "m2", "type": "sign", "sign": s["code"], "q": "Que signifie ce panneau ?",
               "o": [s["name"], d[0]["name"], d[1]["name"]], "a": 0, "e": f"{s['code']} : {s['name']}." + (f" {s['note']}" if s["note"] else ""),
               "eo": [None, f"Ça, c’est le signal {d[0]['code']}.", f"Ça, c’est le signal {d[1]['code']}."],
               "g": 1 if g else 0, "lvl": 1 if s["fam"] in "BC" else 2, "refs": s["refs"] + (["AR 2005, 3e degré"] if g else []),
               "sources": ["AR1975"] + (["AR2005"] if g else []), "status": "verifie", "checked": CHECKED, "code": "AR1975"})
for s in signs:
    if s["fam"] not in "BCE": continue
    d = rng.sample([o for o in by_fam[s["fam"]] if o["code"] != s["code"]], 2)
    qs.append({"id": f"pick-{s['code']}", "ch": s["ch"], "mod": "m2", "type": "signpick", "q": f"Quel panneau signifie : « {s['name']} » ?",
               "o": [s["code"], d[0]["code"], d[1]["code"]], "a": 0, "e": f"C’est le {s['code']}." + (f" {s['note']}" if s["note"] else ""),
               "eo": [None, f"{d[0]['code']} : {d[0]['name']}.", f"{d[1]['code']} : {d[1]['name']}."],
               "g": 1 if s["code"] in m2.GRAVE else 0, "lvl": 2, "refs": s["refs"], "sources": ["AR1975"], "status": "verifie", "checked": CHECKED, "code": "AR1975"})

ids = [q["id"] for q in qs]
dup = [k for k, v in Counter(ids).items() if v > 1]
assert not dup, f"identifiants en double : {dup}"
chs = {c["id"] for m in modules for c in m["chapters"]}
bad = [q["id"] for q in qs if q["ch"] not in chs]
assert not bad, f"chapitre inconnu : {bad[:5]}"
for q in qs:
    assert 0 <= q["a"] < len(q["o"]), q["id"]
    assert all(s in SOURCES for s in q["sources"]), (q["id"], q["sources"])
    if q["status"] == "verifie": assert q["refs"], f"question vérifiée sans référence : {q['id']}"
    assert len(q.get("eo", [])) in (0, len(q["o"])), q["id"]

(ROOT / "content/course.json").write_text(json.dumps({"version": 3, "checked": CHECKED, "modules": modules}, ensure_ascii=False))
(ROOT / "content/questions.json").write_text(json.dumps({"version": 3, "questions": qs}, ensure_ascii=False))
(ROOT / "content/signs.json").write_text(json.dumps({"version": 1, "signs": signs}, ensure_ascii=False))
(ROOT / "content/sources.json").write_text(json.dumps({"checked": CHECKED, "sources": SOURCES}, ensure_ascii=False, indent=1))
print("questions", len(qs), Counter(q["status"] for q in qs), Counter(q["type"] for q in qs))
print("par module", sorted(Counter(q["mod"] for q in qs if q["status"] == "verifie").items(), key=lambda x: int(x[0][1:])))
print("chapitres", len(chs), "dont provisoires", sum(1 for m in modules for c in m["chapters"] if c["status"] != "redige"), "panneaux", len(signs))
print("sans explication des mauvaises réponses", sum(1 for q in qs if not q.get("eo")))

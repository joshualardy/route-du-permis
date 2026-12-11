# Petites fonctions pour écrire les cours et les questions sans répéter la structure JSON.
CHECKED = "2026-12-11"

def p(text, *refs): return {"t": "p", "text": text, "refs": list(refs)}
def L(*items, refs=()): return {"t": "list", "items": list(items), "refs": list(refs)}
def D(term, text, *refs): return {"t": "def", "term": term, "text": text, "refs": list(refs)}
def C(situation, conduite, *refs): return {"t": "case", "sit": situation, "do": conduite, "refs": list(refs)}
def SG(*codes): return {"t": "signs", "codes": list(codes)}
def SC(scene, caption): return {"t": "scene", "scene": scene, "caption": caption}
def TB(head, *rows, refs=()): return {"t": "table", "head": head, "rows": [list(r) for r in rows], "refs": list(refs)}
def note(text, kind="conseil"): return {"t": "note", "kind": kind, "text": text}

KINDS = {
 "intro": "Introduction", "obj": "Objectifs", "def": "Définitions", "rule": "La règle", "cond": "Conditions d’application",
 "how": "Fonctionnement", "exc": "Exceptions et cas particuliers", "must": "Obligations du conducteur", "ban": "Interdictions",
 "cases": "Cas concrets", "errors": "Erreurs fréquentes", "traps": "Pièges de l’examen", "sanc": "Infractions et sanctions",
 "cmp": "Comparaisons", "recap": "À retenir",
}
def S(kind, *blocks, title=None): return {"kind": kind, "title": title or KINDS[kind], "blocks": list(blocks)}

def chapter(cid, title, sections, status="redige"):
    return {"id": cid, "title": title, "status": status, "checked": CHECKED, "code": "AR1975", "sections": sections}

def Q(qid, ch, q, o, a, e, eo, refs, src=("AR1975",), g=0, lvl=1, typ="qcm", **kw):
    d = {"id": qid, "ch": ch, "mod": ch.split("c")[0], "type": typ, "q": q, "o": list(o), "a": a, "e": e, "eo": list(eo),
         "g": g, "lvl": lvl, "refs": list(refs), "sources": list(src), "status": "verifie", "checked": CHECKED, "code": "AR1975"}
    d.update(kw); return d

def VF(qid, ch, q, vrai, e, eo_faux, refs, **kw):
    # eo_faux : pourquoi l'autre réponse est fausse
    return Q(qid, ch, q, ["Vrai", "Faux"], 0 if vrai else 1, e, [None if vrai else eo_faux, eo_faux if vrai else None], refs, typ="vf", **kw)

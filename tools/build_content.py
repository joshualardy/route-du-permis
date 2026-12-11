# Génère content/*.json à partir de l'ancienne version et des métadonnées vérifiées.
# Lancer : python3 tools/build_content.py
import json, pathlib

ROOT = pathlib.Path(__file__).resolve().parent.parent
old = json.loads((ROOT / "tools/extracted.json").read_text())
CHECKED = "2026-12-11"

SOURCES = {
    "AR1975": {"title": "Arrêté royal du 1er décembre 1975 (Code de la route), texte consolidé",
               "url": "https://www.codedelaroute.be/fr/reglementation/1975120109~hra8v386pu"},
    "AR2005": {"title": "Arrêté royal du 30 septembre 2005 désignant les infractions par degré",
               "url": "https://www.codedelaroute.be/fr/reglementation/download/2005014182~5yjza0ajqn"},
    "LOI1968": {"title": "Loi du 16 mars 1968, article 34 (alcool), via codedelaroute.be",
                "url": "https://www.codedelaroute.be/fr/download/goqdw7tttj/news_article"},
    "POLVIT": {"title": "Police.be : vitesse maximale hors autoroute et Régions",
               "url": "https://www.police.be/5337/node/20327"},
    "BXLEXAM": {"title": "be.brussels : formation et examens du permis B",
                "url": "https://be.brussels/fr/transport-mobilite/permis-de-conduire-et-immatriculation/obtenir-son-permis/formation-la-conduite-et-examens-pour-le-permis-de-conduire-b"},
}

# id -> (références, sources, statut)
# statut : "verifie" (règle confirmée dans le texte), "conseil" (recommandation, hors examen),
#          "a_verifier" (désactivée tant qu'elle n'est pas confirmée)
V, C, X = "verifie", "conseil", "a_verifier"
META = {
 "sig-1": (["art. 68"], ["AR1975"], V), "sig-2": (["art. 69"], ["AR1975"], V),
 "sig-3": (["art. 66"], ["AR1975"], V), "sig-4": (["art. 6.1"], ["AR1975"], V),
 "sig-5": (["art. 61.1, 2°"], ["AR1975"], V),
 "sig-6": (["art. 61.1, 1°", "AR 2005, 3e degré, 36°"], ["AR1975", "AR2005"], V),
 "sig-7": (["art. 64.1", "art. 6.3"], ["AR1975"], V),
 "sig-8": (["art. 72.2", "AR 2005, 3e degré, 45°"], ["AR2005"], V),
 "sig-9": (["art. 75.1, 2°"], ["AR1975"], V), "sig-10": (["art. 61.1, 5°"], ["AR1975"], V),
 "prio-1": (["art. 12.3.1"], ["AR1975"], V), "prio-2": (["art. 67.3 (B9)"], ["AR1975"], V),
 "prio-3": (["art. 67.3 (B5)"], ["AR1975"], V), "prio-4": (["art. 12.3.1"], ["AR1975"], V),
 "prio-5": (["art. 37", "art. 38", "AR 2005, 3e degré, 21°"], ["AR1975", "AR2005"], V),
 "prio-6": (["art. 12.1"], ["AR1975"], V), "prio-7": (["art. 12.4"], ["AR1975"], V),
 "prio-8": (["art. 19.3, 3°", "AR 2005, 3e degré, 12°"], ["AR1975", "AR2005"], V),
 "prio-9": (["art. 12.3.1"], ["AR1975"], V), "prio-10": (["art. 67.3 (B11)", "art. 12.3.1"], ["AR1975"], V),
 "vit-1": (["art. 11.1", "règle régionale bruxelloise"], ["POLVIT"], V),
 "vit-2": (["art. 11.1"], ["AR1975"], V), "vit-3": (["art. 11.2"], ["AR1975"], V),
 "vit-4": (["art. 11.2"], ["AR1975", "POLVIT"], V), "vit-5": (["art. 11.2, 1°"], ["AR1975"], V),
 "vit-6": (["art. 21.2"], ["AR1975"], V), "vit-7": (["art. 22bis, 3°"], ["AR1975"], V),
 "vit-8": (["art. 11.2"], ["AR1975"], V), "vit-9": (["art. 11.2, 2°"], ["AR1975"], V),
 "vit-10": (["art. 10.1"], ["AR1975"], V),
 "dep-1": (["art. 16.3"], ["AR1975"], V), "dep-2": (["art. 16.3"], ["AR1975"], V),
 "dep-3": (["art. 17.2, 3°", "AR 2005, 4e degré, 3°"], ["AR1975", "AR2005"], V),
 "dep-4": (["art. 17.2, 3°", "AR 2005, 4e degré, 3°"], ["AR1975", "AR2005"], V),
 "dep-5": (["art. 40ter"], ["AR1975"], V), "dep-6": (["art. 40ter"], ["AR1975"], V),
 "dep-7": (["art. 16.7"], ["AR1975"], V),
 "dep-8": (["art. 68.3 (C35)", "AR 2005, 3e degré, 43°"], ["AR1975", "AR2005"], V),
 "dep-9": (["art. 16.6"], ["AR1975"], V), "dep-10": (["art. 16.4, 1°"], ["AR1975"], V),
 "stat-1": (["art. 2.22", "art. 2.23"], ["AR1975"], V), "stat-2": (["art. 23.1, 1°"], ["AR1975"], V),
 "stat-3": (["art. 23.1, 1°"], ["AR1975"], V), "stat-4": (["art. 24, 4°"], ["AR1975"], V),
 "stat-5": (["art. 24, 7°"], ["AR1975"], V), "stat-6": (["art. 27.1.2"], ["AR1975"], V),
 "stat-7": (["art. 24, 2°"], ["AR1975"], V), "stat-8": (["art. 27bis", "art. 25.1, 14°"], ["AR1975"], V),
 "stat-9": (["art. 25.1, 3°"], ["AR1975"], V), "stat-10": (["art. 12.4"], ["AR1975"], V),
 "auto-1": ([], [], X),
 "auto-2": (["art. 21.4", "AR 2005, 4e degré, 5°"], ["AR1975", "AR2005"], V),
 "auto-3": (["art. 9.7", "AR 2005, 3e degré, 3°"], ["AR1975", "AR2005"], V),
 "auto-4": (["art. 51.2"], ["AR1975"], V), "auto-5": (["art. 9.3.1"], ["AR1975"], V),
 "auto-6": (["art. 16.2"], ["AR1975"], V), "auto-7": (["art. 21.1"], ["AR1975"], V),
 "auto-8": (["art. 21.4", "AR 2005, 4e degré, 5°"], ["AR1975", "AR2005"], V),
 "auto-9": (["art. 10.1, 2° (distance suffisante)"], ["AR1975"], C),
 "auto-10": (["art. 21.4", "art. 9.7"], ["AR1975"], V),
 "vul-1": (["art. 40.4.2", "AR 2005, 3e degré, 27°"], ["AR1975", "AR2005"], V),
 "vul-2": (["art. 19.5", "AR 2005, 3e degré, 26°"], ["AR1975", "AR2005"], V),
 "vul-3": (["art. 22novies", "art. 71.2 (F111)"], ["AR1975"], V),
 "vul-4": (["art. 22bis, 1°"], ["AR1975"], V), "vul-5": (["art. 39"], ["AR1975"], V),
 "vul-6": (["art. 40.3.2"], ["AR1975"], V), "vul-7": (["art. 28"], ["AR1975"], V),
 "vul-8": (["art. 35.1.1", "AR 2005, 3e degré, 20°"], ["AR1975", "AR2005"], V),
 "vul-9": ([], [], X), "vul-10": ([], [], C),
 "cond-1": (["loi du 16 mars 1968, art. 34"], ["LOI1968"], V),
 "cond-2": (["art. 8.4", "AR 2005, 3e degré, 2°"], ["AR1975", "AR2005"], V),
 "cond-3": (["art. 35.1.1"], ["AR1975"], V), "cond-4": ([], [], C),
 "cond-5": (["art. 30.1, 1°"], ["AR1975"], V), "cond-6": (["art. 30.1, 2°"], ["AR1975"], V),
 "cond-7": ([], [], C), "cond-8": ([], [], X), "cond-9": ([], [], X),
 "cond-10": (["art. 20.3", "AR 2005, 4e degré, 4°"], ["AR2005"], V),
}

# Corrections de contenu issues de l'audit (texte exact remplacé)
FIX = {
 "cond-2": {"g": 1, "e": "Le GSM tenu en main est interdit dès que tu conduis, arrêt au feu compris. C’est une infraction du 3e degré : faute grave à l’examen."},
 "vul-3": {"q": "Tu entres dans une zone cyclable (panneau F111), derrière deux cyclistes.",
           "e": "Dans une zone cyclable, les véhicules à moteur sont admis mais ne peuvent pas dépasser les cyclistes, et la vitesse ne dépasse jamais 30 km/h."},
 "stat-6": {"e": "Zone bleue : disque obligatoire les jours ouvrables de 9 h à 18 h, 2 heures maximum, sauf autre indication."},
 "auto-3": {"o": ["Jamais pour circuler, sauf exceptions (véhicules prioritaires en mission, dépanneuses…) ; on s’y arrête seulement en cas de panne", "Pour doubler un bouchon", "Pour une pause"],
            "e": "Circuler sur la bande d’arrêt d’urgence est interdit, sauf pour quelques services listés. Infraction du 3e degré. On ne s’y immobilise qu’en cas de force majeure, comme une panne."},
 "auto-5": {"e": "Règle générale : tu te tiens le plus près possible du bord droit, et tu reprends ta place à droite dès que les circonstances le permettent."},
 "auto-6": {"o": ["C’est permis quand la circulation roule en files", "C’est un dépassement par la droite interdit", "Je dois ralentir pour rester à sa hauteur"],
            "e": "Quand la circulation se fait en files, le fait qu’une file roule plus vite qu’une autre n’est pas un dépassement. Exception : à l’approche d’un passage pour piétons non réglé."},
 "auto-9": {"e": "La loi exige une distance de sécurité suffisante selon ta vitesse. Les 2 secondes sont un repère conseillé pour l’estimer."},
 "prio-5": {"e": "Quand tu entends l’avertisseur sonore spécial, tu dois dégager la voie et céder le passage, au besoin en t’arrêtant. Ne pas le faire est une infraction du 3e degré."},
 "dep-8": {"q": "Panneau rond à bord rouge : une voiture rouge à côté d’une voiture noire. Il signifie…",
           "o": ["Interdiction de dépasser par la gauche un véhicule attelé ou à plus de deux roues", "Voitures en double file autorisées", "Fin d’interdiction de dépasser"],
           "e": "C’est le signal C35. Tu peux encore dépasser un deux-roues. Ne pas respecter ce signal est une infraction du 3e degré."},
 "vul-4": {"e": "Zone de rencontre : 20 km/h, et les piétons peuvent utiliser toute la largeur de la voie."},
 "vul-7": {"e": "Le code interdit d’ouvrir une portière sans s’être assuré que ça ne crée ni danger ni gêne. Regarde dans le rétroviseur et par-dessus ton épaule."},
 "stat-1": {"e": "L’arrêt dure le temps de faire monter ou descendre quelqu’un, ou de charger. Au-delà, tu stationnes. Faire le plein ou recharger une voiture électrique compte comme du stationnement."},
}

# Règles de leçon : (texte, références, statut). Remplace les anciennes listes.
LESSONS = {
 "sig": [
  ("Triangle à bord rouge : danger. Rond à bord rouge : interdiction. Rond bleu : obligation. Carré ou rectangle bleu : indication.", ["art. 66 à 71"], V),
  ("Les injonctions d’un agent qualifié priment sur la signalisation et sur les règles de circulation. La signalisation prime sur les règles de circulation.", ["art. 6.1", "art. 6.2"], V),
  ("Feu orange fixe : tu t’arrêtes. Seule exception, tu es si près que tu ne pourrais plus t’arrêter en sécurité.", ["art. 61.1, 2°"], V),
  ("Feu orange clignotant : tu passes en redoublant de prudence. Les panneaux de priorité ou la priorité de droite s’appliquent.", ["art. 64.1", "art. 6.3"], V),
  ("Feu rouge : interdiction de franchir la ligne d’arrêt, même pour tourner à droite. Une flèche verte allumée permet d’aller dans sa direction, à condition de céder le passage. Brûler un feu rouge : 3e degré.", ["art. 61.1, 1° et 5°", "AR 2005"], V),
  ("Ligne blanche continue : interdit de la franchir. 3e degré.", ["art. 72.2", "AR 2005"], V),
  ("Ligne jaune discontinue le long du bord : stationnement interdit le long de cette ligne.", ["art. 75.1, 2°"], V)],
 "prio": [
  ("Sans signalisation, priorité de droite : tu cèdes le passage à qui vient de ta droite.", ["art. 12.3.1"], V),
  ("Losange jaune (B9) : voie prioritaire. Losange barré (B11) : fin de la voie prioritaire.", ["art. 67.3"], V),
  ("Triangle pointe en bas (B1) : céder le passage. STOP (B5) : arrêt complet puis céder le passage.", ["art. 67.3"], V),
  ("Tout usager cède le passage aux véhicules sur rails, donc au tram.", ["art. 12.1"], V),
  ("Dans un rond-point, la priorité de droite ne joue pas pour celui qui y circule déjà : il a la priorité sur celui qui entre.", ["art. 12.3.1"], V),
  ("Quand tu entends l’avertisseur sonore spécial d’un véhicule prioritaire, tu dégages la voie et tu cèdes le passage. 3e degré sinon.", ["art. 37", "art. 38", "AR 2005"], V),
  ("Tu cèdes à tout le monde quand tu débouches d’un chemin de terre, quand tu sors d’une propriété ou d’une place de stationnement, et quand tu fais une manœuvre.", ["art. 12.3.1", "art. 12.4"], V),
  ("Pour tourner à gauche, tu cèdes le passage à ceux qui arrivent en sens inverse. 3e degré sinon.", ["art. 19.3, 3°", "AR 2005"], V)],
 "vit": [
  ("Agglomération : 50 km/h selon le code fédéral. La Région bruxelloise applique 30 km/h par défaut.", ["art. 11.1", "règle régionale"], V),
  ("Hors agglomération : 90 km/h en Wallonie, 70 km/h en Flandre et à Bruxelles.", ["art. 11.2"], V),
  ("Autoroute : 120 km/h maximum. Minimum 70 km/h, sauf panneau qui fixe moins.", ["art. 11.2", "art. 21.2"], V),
  ("Route à 2 × 2 bandes séparées autrement que par un marquage (berme) : 120 km/h. Séparées par un simple marquage : limite régionale.", ["art. 11.2"], V),
  ("Zone résidentielle ou zone de rencontre : 20 km/h.", ["art. 22bis, 3°"], V),
  ("Tu adaptes ta vitesse aux usagers, à la météo, à la visibilité et au trafic, et tu dois pouvoir t’arrêter devant tout obstacle prévisible.", ["art. 10.1"], V),
  ("Tout excès de vitesse compte comme faute grave à l’examen.", ["be.brussels"], V)],
 "dep": [
  ("On dépasse par la gauche.", ["art. 16.3"], V),
  ("On dépasse par la droite un véhicule qui a indiqué qu’il tourne à gauche et s’est porté à gauche, et les véhicules sur rails.", ["art. 16.3", "art. 16.9"], V),
  ("Interdit de dépasser par la gauche dans un virage ou à l’approche d’un sommet de côte sans visibilité suffisante : 4e degré.", ["art. 17.2, 3°", "AR 2005"], V),
  ("Interdit aussi à l’approche d’un passage pour piétons non réglé, et dans un carrefour où joue la priorité de droite.", ["art. 17.2, 2° et 5°"], V),
  ("Cycliste : au moins 1 m d’écart en agglomération, 1,5 m hors agglomération.", ["art. 40ter"], V),
  ("Avant : vérifier que personne ne t’a déjà commencé à te dépasser. Après : reprendre ta place à droite dès que possible.", ["art. 16.4, 1°", "art. 16.6"], V),
  ("Quand on te dépasse : tu serres à droite et tu n’accélères pas.", ["art. 16.7"], V)],
 "stat": [
  ("Arrêt : le temps de faire monter, descendre ou charger. Au-delà, c’est du stationnement. Faire le plein compte comme stationnement.", ["art. 2.22", "art. 2.23"], V),
  ("On se range à droite. Sur une chaussée à sens unique, les deux côtés sont permis.", ["art. 23.1, 1°"], V),
  ("Arrêt et stationnement interdits à moins de 5 m d’un passage pour piétons, à moins de 5 m d’un carrefour, et sur une piste cyclable.", ["art. 24"], V),
  ("Stationnement interdit devant l’accès carrossable d’une propriété.", ["art. 25.1, 3°"], V),
  ("Zone bleue : disque obligatoire les jours ouvrables de 9 h à 18 h, 2 heures maximum.", ["art. 27.1.2"], V),
  ("Places pour personnes handicapées : uniquement avec la carte spéciale.", ["art. 27bis"], V),
  ("Quitter sa place est une manœuvre : tu cèdes le passage à tous.", ["art. 12.4"], V)],
 "auto": [
  ("Piétons, cyclistes et cyclomoteurs n’ont pas accès à l’autoroute.", ["art. 21.1"], V),
  ("Demi-tour, marche arrière, contresens et passages par la berme sont interdits : 4e degré. Arrêt et stationnement interdits hors aires prévues.", ["art. 21.4", "AR 2005"], V),
  ("Circuler sur la bande d’arrêt d’urgence est interdit, sauf quelques services listés. 3e degré.", ["art. 9.7", "AR 2005"], V),
  ("Tu te tiens à droite et tu y reviens dès que possible.", ["art. 9.3.1"], V),
  ("En circulation en files, une file qui avance plus vite qu’une autre ne dépasse pas.", ["art. 16.2"], V),
  ("Panne : triangle à au moins 100 m sur autoroute, 30 m ailleurs.", ["art. 51.2"], V),
  ("Distance de sécurité suffisante selon ta vitesse. Repère conseillé : 2 secondes.", ["art. 10.1, 2°"], C),
  ("À l’insertion, céder le passage à ceux qui roulent déjà sur l’autoroute.", [], X)],
 "vul": [
  ("Piéton engagé ou sur le point de s’engager sur un passage non réglé : tu lui cèdes le passage. 3e degré sinon.", ["art. 40.4.2", "AR 2005"], V),
  ("En tournant, tu cèdes le passage aux piétons qui traversent la chaussée où tu entres.", ["art. 19.5"], V),
  ("Zone cyclable (F111) : véhicules à moteur admis, mais interdits de dépasser les cyclistes. 30 km/h maximum.", ["art. 22novies"], V),
  ("Zone de rencontre ou résidentielle : 20 km/h, les piétons peuvent utiliser toute la largeur.", ["art. 22bis"], V),
  ("En agglomération, un bus qui clignote pour quitter son arrêt : tu le laisses partir.", ["art. 39"], V),
  ("Tram à l’arrêt sans refuge : tu t’arrêtes pour laisser monter et descendre les voyageurs.", ["art. 40.3.2"], V),
  ("Enfant de moins de 1,35 m : dispositif de retenue adapté. 3e degré sinon.", ["art. 35.1.1", "AR 2005"], V),
  ("Ouvrir une portière seulement après s’être assuré que ça ne crée ni danger ni gêne.", ["art. 28"], V),
  ("Zone avancée pour cyclistes (F14) devant un feu : les autres conducteurs s’arrêtent avant.", ["art. 71.2"], X)],
 "cond": [
  ("Alcool : 0,5 g/l de sang (0,22 mg/l d’air expiré). 0,2 g/l pour les conducteurs professionnels.", ["loi du 16 mars 1968, art. 34"], V),
  ("Appareil à écran tenu en main : interdit dès que tu conduis, sauf fixé dans un support. 3e degré.", ["art. 8.4", "AR 2005"], V),
  ("Ceinture obligatoire pour tous, à toutes les places équipées.", ["art. 35.1.1"], V),
  ("Feux de route : remplacés par les feux de croisement à l’approche d’un usager en sens inverse.", ["art. 30.1, 1°"], V),
  ("Feux de brouillard arrière : seulement si brouillard, neige ou forte pluie réduisent la visibilité sous environ 100 m.", ["art. 30.1, 2°"], V),
  ("Passage à niveau : barrières en mouvement ou feux rouges clignotants, tu ne t’engages pas. 4e degré.", ["art. 20.3", "AR 2005"], V),
  ("Long trajet : une pause toutes les 2 heures environ. Sous la pluie, la distance de freinage peut doubler.", [], C),
  ("Équipement obligatoire : triangle, gilet fluorescent, extincteur, trousse de secours.", [], X)],
}

themes = []
for t in old["THEMES"]:
    rules = [{"id": f"{t['id']}-r{i+1}", "text": tx, "refs": rf, "status": st}
             for i, (tx, rf, st) in enumerate(LESSONS[t["id"]])]
    themes.append({"id": t["id"], "name": t["name"], "sub": t["sub"], "rules": rules})

questions = []
for i, r in enumerate(old["RAW"]):
    qid = f"{r[0]}-{i % 10 + 1}"
    refs, srcs, status = META[qid]
    q = {"id": qid, "theme": r[0], "q": r[1], "o": r[2], "a": r[3], "e": r[4], "g": r[5],
         "refs": refs, "sources": srcs, "status": status, "checked": CHECKED, "code": "AR1975"}
    q.update(FIX.get(qid, {}))
    questions.append(q)

(ROOT / "tools/legacy_themes.json").write_text(json.dumps({"version": 2, "themes": themes}, ensure_ascii=False, indent=1))
(ROOT / "tools/legacy_questions.json").write_text(json.dumps({"version": 2, "questions": questions}, ensure_ascii=False, indent=1))
(ROOT / "content/sources.json").write_text(json.dumps({"checked": CHECKED, "sources": SOURCES}, ensure_ascii=False, indent=1))
st = {}
for q in questions: st[q["status"]] = st.get(q["status"], 0) + 1
print("questions", len(questions), st, "graves actives", sum(q["g"] for q in questions if q["status"] == V))

from lib import *

MODULE = {"id": "m9", "n": 9, "name": "Alcool, drogues et comportement", "sub": "Être en état de conduire : alcool, drogues, médicaments, distraction, fatigue."}

CH = [
chapter("m9c1", "L’alcool", [
 S("rule", TB(["Taux", "Conducteur ordinaire", "Sanction de base (loi de 1968)"], ["De 0,5 à 0,8 g/l de sang (0,22 à 0,35 mg/l d’air expiré)", "Infraction", "Amende de 200 à 4 000 €"], ["Plus de 0,8 g/l (0,35 mg/l)", "Infraction plus grave", "Amende de 1 600 à 16 000 €"], ["Refus du test", "Infraction", "Comme plus de 0,8 g/l"], refs=("loi du 16 mars 1968, art. 34",)),
   p("Pour les conducteurs professionnels, les seuils sont plus bas : 0,2 g/l de sang (0,09 mg/l d’air expiré).", "loi du 16 mars 1968, art. 34 § 3"),
   p("Conduire en état d’ivresse est puni d’une amende et d’une déchéance du droit de conduire d’1 mois à 5 ans, voire définitive.", "loi du 16 mars 1968, art. 35"),
   p("Le juge peut limiter ton permis aux véhicules équipés d’un éthylotest antidémarrage.", "loi du 16 mars 1968, art. 37/1")),
 S("how", note("Les montants de la loi sont des montants de base. Les sommes réellement payées sont plus élevées, à cause des décimes additionnels.", "info"),
   note("L’alcool allonge le temps de réaction et donne une fausse impression de maîtrise. Seul le temps fait baisser le taux : café, douche ou repas n’y changent rien.", "conseil")),
 S("traps", L("0,5 g/l de sang correspond à 0,22 mg/l d’air expiré : ce sont deux mesures de la même limite.", "Refuser le test est puni au moins aussi sévèrement qu’un taux élevé.")),
 S("recap", L("Limite : 0,5 g/l (0,22 mg/l d’air expiré). Professionnels : 0,2 g/l.", "Au-delà de 0,8 g/l : sanctions beaucoup plus lourdes.")),
]),
chapter("m9c2", "Drogues et médicaments", [
 S("rule", p("Conduire avec dans l’organisme du THC (cannabis), de l’amphétamine, de la MDMA (ecstasy), de la morphine ou de l’héroïne, ou de la cocaïne, au-delà des seuils fixés, est puni d’une amende de 1 600 à 16 000 €. Refuser le test, ou confier son véhicule à une personne sous influence, est aussi puni.", "loi du 16 mars 1968, art. 37bis"),
   p("Tout conducteur doit être en état de conduire et garder la maîtrise de son véhicule.", "art. 8.3")),
 S("how", note("Certains médicaments diminuent la vigilance (somnifères, calmants, certains antidouleurs ou antiallergiques). Lis la notice et demande à ton médecin ou à ton pharmacien si tu peux conduire.", "conseil")),
 S("recap", L("Drogues : tolérance quasi nulle, amendes lourdes.", "Médicament qui endort : pas de volant.")),
]),
chapter("m9c3", "Distraction, fatigue et émotions", [
 S("rule", p("Tu ne peux pas tenir en main ni manipuler un appareil mobile à écran en conduisant, sauf s’il est fixé dans un support prévu. Infraction du 3e degré, faute grave à l’examen.", "art. 8.4", "AR 2005, 3e degré, 2°/2"),
   p("Tu dois être apte à conduire et garder le contrôle de ton véhicule à tout moment. Ne pas respecter cette obligation est une infraction du 3e degré.", "art. 8.3", "AR 2005, 3e degré, 2°/1")),
 S("how", note("Fatigue : bâillements, yeux qui piquent, écarts de trajectoire sont des signaux d’alerte. Le seul remède est l’arrêt et le sommeil. Sur un long trajet, fais une pause environ toutes les deux heures.", "conseil"),
   note("Stress et colère réduisent l’attention et poussent à prendre des risques. Laisse de la marge, ne réponds pas aux provocations.", "conseil"),
   note("Régler le GPS, manger, chercher un objet : toute tâche secondaire détourne le regard. Fais-le à l’arrêt.", "conseil")),
 S("recap", L("GSM en main : 3e degré, même arrêté au feu.", "Fatigue : s’arrêter.")),
]),
]

QS = [
Q("m9-1", "m9c1", "0,5 g/l de sang correspond à combien dans l’air expiré ?", ["0,22 mg/l", "0,5 mg/l", "0,35 mg/l"], 0, "Les deux mesures de la même limite : 0,5 g/l de sang ou 0,22 mg/l d’air expiré.", [None, "Les unités ne se comparent pas ainsi.", "0,35 mg/l correspond à 0,8 g/l."], ["loi du 16 mars 1968, art. 34"], src=("LOI1968",), lvl=2),
Q("m9-2", "m9c1", "Tu refuses de souffler dans l’éthylotest.", ["C’est puni comme un taux de plus de 0,8 g/l", "C’est mon droit, sans conséquence", "Je reçois un simple avertissement"], 0, "Le refus est puni des sanctions les plus lourdes de l’art. 34 § 2.", [None, "Le refus est une infraction.", "Sanction lourde."], ["loi du 16 mars 1968, art. 34 § 2"], src=("LOI1968",), lvl=2),
Q("m9-3", "m9c1", "Un café fort fait-il baisser ton taux d’alcool ?", ["Non, seul le temps le fait baisser", "Oui, de moitié", "Oui, avec de l’eau"], 0, "Le corps élimine l’alcool à son rythme.", [None, "Idée fausse.", "Idée fausse."], [], src=(), status="conseil"),
Q("m9-4", "m9c2", "Conduire après avoir fumé du cannabis, avec du THC au-delà du seuil, est puni d’une amende de…", ["1 600 à 16 000 €", "50 €", "Rien si je me sens bien"], 0, "Art. 37bis de la loi de 1968.", [None, "Beaucoup plus lourd.", "Le test seul compte."], ["loi du 16 mars 1968, art. 37bis"], src=("LOI1968",), lvl=2),
Q("m9-5", "m9c2", "Tu prêtes ta voiture à un ami que tu sais sous l’effet de la drogue.", ["Tu commets aussi une infraction", "Seul lui est responsable", "C’est permis s’il a le permis"], 0, "Confier son véhicule à une personne sous influence est puni.", [None, "La loi te vise aussi.", "Le permis ne change rien."], ["loi du 16 mars 1968, art. 37bis"], src=("LOI1968",), lvl=3),
Q("m9-6", "m9c3", "Tu sens tes paupières lourdes sur l’autoroute.", ["Je m’arrête dès que possible pour dormir", "J’ouvre la fenêtre et je continue", "J’accélère pour arriver plus vite"], 0, "Seul le repos combat la fatigue.", [None, "Effet très court.", "Dangereux."], [], src=(), status="conseil"),
Q("m9-7", "m9c3", "Arrêté dans un bouchon, moteur en marche, peux-tu lire tes messages GSM en main ?", ["Non", "Oui, la voiture ne bouge pas", "Oui, quelques secondes"], 0, "Tu conduis toujours : l’interdiction s’applique. 3e degré.", [None, "Le véhicule est dans la circulation.", "Même brièvement."], ["art. 8.4", "AR 2005, 3e degré, 2°/2"], src=("AR1975", "AR2005"), g=1),
]
for q in QS:
    if q["status"] == "verifie" and not q["refs"]: q["status"] = "conseil"

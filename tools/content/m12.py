from lib import *

MODULE = {"id": "m12", "n": 12, "name": "Infractions et sanctions", "sub": "Les quatre degrés, ce qu’ils coûtent, retrait et déchéance du permis."}

CH = [
chapter("m12c1", "Les quatre degrés d’infraction", [
 S("intro", p("Les infractions au code de la route sont classées en quatre degrés, du moins grave au plus grave. À l’examen théorique, une erreur sur une infraction du 3e ou du 4e degré, ou sur une vitesse maximale, coûte 5 points au lieu d’1.", "AR 2005", "be.brussels")),
 S("how", TB(["Degré", "Exemples"], ["4e degré", "Ignorer les gestes d’arrêt d’un agent, pousser à la vitesse, dépasser en virage ou en côte sans visibilité, s’engager sur un passage à niveau fermé ou clignotant, s’y arrêter, demi-tour ou marche arrière sur autoroute, courses sur la voie publique"],
     ["3e degré", "Désobéir à un agent, GSM en main, rouler sur la bande d’arrêt d’urgence, brûler un feu rouge, franchir une ligne continue, sens interdit (C1), ne pas céder à un piéton engagé ou à un véhicule prioritaire, refuser le passage en tournant, enfant sans siège adapté, ne pas respecter le C35"],
     ["2e degré", "Vitesse inadaptée, ne pas céder à droite, ne pas respecter un STOP ou un « céder le passage », orange fixe, ceinture, stationnement dangereux, feux de route éblouissants"],
     ["1er degré", "Les autres infractions au code"], refs=("AR 2005",))),
 S("traps", L("Le STOP non respecté est du 2e degré, mais brûler un feu rouge est du 3e.", "Le GSM en main est du 3e degré.", "Un excès de vitesse est toujours compté comme faute grave à l’examen, même s’il n’a pas de degré.")),
 S("recap", L("4e degré : les comportements les plus dangereux.", "3e et 4e degrés et vitesse : 5 points à l’examen.")),
]),
chapter("m12c2", "Ce que coûte une infraction", [
 S("rule", TB(["Infraction", "Amende prévue par la loi (montants de base)"], ["1er degré", "80 à 2 000 €"], ["2e degré", "160 à 2 000 €"], ["3e degré", "240 à 4 000 €"], ["4e degré", "320 à 4 000 €, et déchéance du droit de conduire de 8 jours à 5 ans"], ["Excès de vitesse", "Amende selon le dépassement, déchéance possible au-delà de 40 km/h, ou de 30 km/h en agglomération et en zone 30"], refs=("loi du 16 mars 1968, art. 29",)),
   note("Ces montants sont des bases légales : les sommes réellement payées sont plus élevées à cause des décimes additionnels.", "info"),
   p("Pour certaines infractions sans dommage à autrui, la police peut proposer une perception immédiate (transaction). Le paiement éteint en principe les poursuites.", "loi du 16 mars 1968, art. 65"),
   p("Le véhicule peut être immobilisé, voire confisqué dans certains cas.", "loi du 16 mars 1968, art. 50")),
 S("recap", L("Plus le degré est haut, plus l’amende est lourde.", "4e degré : déchéance possible.")),
]),
chapter("m12c3", "Retrait immédiat et déchéance du permis", [
 S("def", D("Retrait immédiat", "Le permis est retiré sur-le-champ, sur décision du procureur du Roi, par exemple après un délit de fuite, un accident grave dû à une faute grave, ou certains excès de vitesse. Il est rendu après 15 jours, sauf prolongation par le tribunal de police (jusqu’à 3 mois, renouvelable).", "loi du 16 mars 1968, art. 55", "art. 55bis", "art. 56"),
   D("Déchéance du droit de conduire", "Une peine prononcée par le juge : tu n’as plus le droit de conduire pendant une durée de 8 jours à 5 ans, ou définitivement dans certains cas. La réintégration peut dépendre d’examens théorique, pratique, médical ou psychologique.", "loi du 16 mars 1968, art. 38")),
 S("exc", p("La loi est plus sévère pour les conducteurs titulaires du permis B depuis moins de deux ans : la réintégration dépend d’examens.", "loi du 16 mars 1968, art. 38 § 5")),
 S("recap", L("Retrait immédiat : 15 jours, prolongeable.", "Déchéance : décidée par le juge, de 8 jours à 5 ans ou définitive.")),
]),
chapter("m12c4", "Récidive et barème de l’examen", [
 S("rule", p("Une nouvelle infraction grave dans les 3 ans après une condamnation fait monter la peine : amendes beaucoup plus lourdes, et déchéance d’au moins 3 mois avec les quatre examens de réintégration dans certains cas.", "loi du 16 mars 1968, art. 36", "art. 38 § 6"),
   TB(["Examen théorique à Bruxelles", ""], ["Questions", "50, sur ordinateur"], ["Temps par question", "15 secondes maximum"], ["Erreur simple", "1 point"], ["Erreur sur une infraction grave (3e ou 4e degré) ou une vitesse", "5 points"], ["Réussite", "41/50, et pas deux fautes graves"], ["Validité", "3 ans"], refs=("be.brussels",)),
   p("Après deux échecs consécutifs, 12 heures de cours dans une école de conduite agréée sont obligatoires avant de repasser l’examen.", "be.brussels")),
 S("recap", L("Récidive dans les 3 ans : sanctions alourdies.", "Examen : 41/50, deux fautes graves éliminent.")),
]),
]

QS = [
Q("m12-1", "m12c1", "Brûler un feu rouge est une infraction du…", ["3e degré", "2e degré", "1er degré"], 0, "3e degré, donc faute grave à l’examen.", [None, "Plus grave.", "Beaucoup plus grave."], ["AR 2005, 3e degré, 36°"], src=("AR2005",), g=1),
Q("m12-2", "m12c1", "Ne pas marquer l’arrêt au STOP est une infraction du…", ["2e degré", "3e degré", "4e degré"], 0, "Le non-respect des signaux B1 et B5 est du 2e degré.", [None, "C’est le feu rouge qui est du 3e degré.", "Beaucoup moins grave."], ["AR 2005, 2e degré"], src=("AR2005",), lvl=2),
Q("m12-3", "m12c1", "S’arrêter sur un passage à niveau est une infraction du…", ["4e degré", "3e degré", "2e degré"], 0, "4e degré.", [None, "Plus grave.", "Beaucoup plus grave."], ["AR 2005, 4e degré, 6°"], src=("AR2005",), g=1, lvl=2),
Q("m12-4", "m12c2", "Quelle infraction peut entraîner une déchéance du droit de conduire prévue directement par la loi ?", ["Une infraction du 4e degré", "Une infraction du 1er degré", "Un stationnement payant non réglé"], 0, "Le 4e degré prévoit une déchéance de 8 jours à 5 ans.", [None, "Le 1er degré prévoit une amende.", "Ce n’est pas une infraction au code de la route au sens du degré."], ["loi du 16 mars 1968, art. 29"], src=("LOI1968",), lvl=3),
Q("m12-5", "m12c3", "Après un retrait immédiat, ton permis est rendu en principe après…", ["15 jours", "1 jour", "1 an"], 0, "15 jours, sauf prolongation par le tribunal.", [None, "Trop court.", "Trop long."], ["loi du 16 mars 1968, art. 56"], src=("LOI1968",), lvl=2),
Q("m12-6", "m12c3", "Qui prononce une déchéance du droit de conduire ?", ["Le juge", "Le policier sur place", "L’assureur"], 0, "La déchéance est une peine prononcée par le juge.", [None, "Le policier peut participer à un retrait immédiat, pas à une déchéance.", "Sans rapport."], ["loi du 16 mars 1968, art. 38"], src=("LOI1968",), lvl=2),
Q("m12-7", "m12c4", "À l’examen, tu fais 4 fautes simples et 1 faute grave. Ton score ?", ["41/50, réussi", "45/50, réussi", "40/50, raté"], 0, "50 − 4 − 5 = 41 : tout juste réussi.", [None, "La faute grave coûte 5 points.", "Le calcul donne 41."], ["be.brussels"], src=("BXLEXAM",), lvl=2),
Q("m12-8", "m12c4", "Tu fais deux fautes graves et aucune autre erreur.", ["Raté", "Réussi avec 40/50", "Réussi avec 48/50"], 0, "Deux fautes graves entraînent l’échec (50 − 10 = 40).", [None, "40 est sous le seuil de 41, et deux graves éliminent.", "Chaque grave coûte 5 points."], ["be.brussels"], src=("BXLEXAM",), lvl=2),
Q("m12-9", "m12c4", "Combien de temps l’attestation de réussite de l’examen théorique est-elle valable ?", ["3 ans", "1 an", "Toute la vie"], 0, "3 ans : l’examen pratique doit être passé avant.", [None, "Plus long.", "Elle expire."], ["be.brussels"], src=("BXLEXAM",), lvl=3),
]

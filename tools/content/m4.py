from lib import *

MODULE = {"id": "m4", "n": 4, "name": "Vitesse", "sub": "Limites par Région et par route, zones, adaptation, distances."}
REG = {"t": "regions"}

CH = [
chapter("m4c1", "Les limites générales", [
 S("obj", L("Connaître la vitesse maximale par défaut partout où tu roules.", "Savoir ce qui change d’une Région à l’autre.", "Comprendre la portée d’un panneau C43.")),
 S("intro", p("À l’examen, toute erreur sur une vitesse maximale compte comme une faute grave. Ces chiffres sont donc à connaître sans hésitation, avec leur Région.", "be.brussels")),
 S("rule", p("En agglomération : 50 km/h selon le code fédéral. La Région de Bruxelles-Capitale applique 30 km/h par défaut. Un panneau C43 peut fixer une autre limite.", "art. 11.1", "règle régionale bruxelloise"),
   p("Hors agglomération, les règles dépendent de la Région. Partout : 120 km/h sur autoroute et sur les routes à au moins deux bandes par sens séparées par une berme ou un autre dispositif que le marquage.", "art. 11.2"),
   TB(["Route hors agglomération", "Bruxelles", "Wallonie", "Flandre"], ["Autoroute, 2 × 2 bandes séparées", "120 km/h", "120 km/h", "120 km/h"], ["Autres routes", "70 km/h", "90 km/h", "70 km/h (90 km/h si un C43 l’indique)"], ["Chaussée à voie centrale", "70 km/h", "70 km/h", "70 km/h"], refs=("art. 11.2",)),
   REG,
   p("Sur autoroute, la vitesse minimale est de 70 km/h, sauf si un C43 fixe une limite plus basse.", "art. 21.2")),
 S("how", p("Le C43 vaut jusqu’au prochain carrefour, jusqu’au prochain C43, ou jusqu’à la limite d’une agglomération ou d’une zone. Le C45 marque la fin d’une limitation.", "art. 68.3"),
   SG("C43", "C45", "F1a", "F4a", "F12a", "F5")),
 S("exc", L("Cyclomoteurs : 25 km/h en classe A, 45 km/h en classe B.", "En Wallonie, 30 km/h sur les parties de la voie réservées aux piétons et cyclistes (D9, D10).", "Les camions de plus de 3,5 t et les bus sont limités à 90 km/h sur autoroute.", refs=("art. 11.1", "art. 11.2", "art. 11.3"))),
 S("cases", C("Tu sors de Bruxelles par une route ordinaire, sans panneau de vitesse après le F3.", "Tu restes dans la Région bruxelloise : 70 km/h.", "art. 11.2"),
   C("Tu entres en Wallonie sur une route à deux bandes, une par sens, sans panneau.", "90 km/h hors agglomération.", "art. 11.2"),
   C("Route à 2 × 2 bandes en Wallonie, séparées par une simple ligne blanche.", "Pas de berme : 90 km/h, pas 120.", "art. 11.2")),
 S("traps", L("La limite par défaut change avec la Région : repère où se passe la question.", "120 km/h exige une séparation physique des sens, pas un simple marquage.", "Le 130 km/h n’existe pas en Belgique.")),
 S("sanc", p("À l’examen, toute réponse qui dépasse la vitesse maximale autorisée est une faute grave (5 points).", "be.brussels")),
 S("recap", L("Agglomération : 30 km/h à Bruxelles, 50 km/h ailleurs.", "Hors agglomération : 70 km/h à Bruxelles et en Flandre, 90 km/h en Wallonie.", "Autoroute et 2 × 2 avec berme : 120 km/h. Minimum sur autoroute : 70 km/h.")),
]),
chapter("m4c2", "Zones et dispositifs à vitesse réduite", [
 S("rule", TB(["Lieu", "Signal", "Vitesse"], ["Zone 30", "F4a à F4b", "30 km/h"], ["Abords d’école", "F4a avec A23", "30 km/h"], ["Zone résidentielle ou de rencontre", "F12a à F12b", "20 km/h"], ["Chemin réservé (piétons, cyclistes, cavaliers)", "F99 à F101", "30 km/h"], ["Zone cyclable", "F111 à F113", "30 km/h"], ["Dispositif surélevé", "A14, F87", "30 km/h au passage"], ["Zone piétonne (véhicules admis)", "F103 à F105", "Au pas"], ["Rue réservée au jeu", "C3 et panneau", "Au pas"], refs=("art. 22bis", "art. 22ter", "art. 22quater", "art. 22quinquies", "art. 22sexies", "art. 22septies", "art. 22novies")),
   SG("F4a", "F12a", "F99a", "F111", "F87", "A14", "F103")),
 S("how", p("Zone résidentielle ou de rencontre : les piétons peuvent utiliser toute la largeur de la voie et les jeux y sont permis. Tu ne les mets pas en danger, tu ne les gênes pas, et tu redoubles de prudence près des enfants. Le stationnement n’y est permis qu’aux emplacements marqués d’un P ou signalés.", "art. 22bis"),
   p("Zone piétonne : seuls certains véhicules sont admis (services, riverains vers leur garage, livraisons en cas de nécessité, taxis…). Ils roulent au pas et cèdent le passage aux piétons. Le stationnement y est interdit.", "art. 22sexies"),
   p("Zone cyclable : les véhicules à moteur y sont admis mais ne peuvent pas dépasser les cyclistes.", "art. 22novies")),
 S("traps", L("La zone résidentielle est à 20 km/h, pas à 30.", "Au dispositif surélevé, la limite de 30 km/h vaut pour le passage du dispositif.", "Dans une zone piétonne, « au pas » veut dire la vitesse d’un piéton.")),
 S("sanc", p("Gêner ou mettre en danger les piétons dans une zone résidentielle ou de rencontre : 3e degré. Ne pas rouler au pas ou ne pas céder aux piétons dans une zone piétonne : 3e degré.", "AR 2005, 3e degré, 15° et 17°")),
 S("recap", L("Zone 30 et zone cyclable : 30. Zone résidentielle : 20. Zone piétonne et rue réservée au jeu : au pas.")),
]),
chapter("m4c3", "Adapter sa vitesse et garder ses distances", [
 S("rule", p("Tu adaptes ta vitesse à la présence d’autres usagers, surtout les plus vulnérables, aux conditions météo, à l’aménagement des lieux, à la densité du trafic, à la visibilité, à l’état de la route, et à l’état et au chargement de ton véhicule. Ta vitesse ne doit ni causer d’accident ni gêner la circulation.", "art. 10.1, 1°"),
   p("Tu gardes avec le véhicule qui te précède une distance de sécurité suffisante, selon ta vitesse.", "art. 10.1, 2°"),
   p("Tu dois pouvoir t’arrêter à tout moment devant un obstacle prévisible.", "art. 10.1, 3°")),
 S("ban", L("Ralentir de façon anormale sans raison, ou freiner brusquement sans nécessité.", "Inciter un autre conducteur à rouler trop vite : 4e degré.", refs=("art. 10.2", "art. 10.4", "AR 2005, 4e degré, 2°")),
   p("Si tu ralentis fortement, tu le signales avec les feux de stop ou en levant le bras.", "art. 10.2")),
 S("must", p("Près d’animaux sur la route, tu ralentis, et tu t’arrêtes s’ils montrent des signes de frayeur.", "art. 10.3")),
 S("how", note("Les repères qui suivent viennent de la physique du freinage. Le code ne les chiffre pas. Ils servent à comprendre pourquoi la loi exige une distance « suffisante ».", "info"),
   L("Distance d’arrêt = distance parcourue pendant le temps de réaction + distance de freinage.", "Pendant une seconde de réaction, à 50 km/h, tu parcours environ 14 m. À 90 km/h, environ 25 m.", "La distance de freinage augmente avec le carré de la vitesse : rouler deux fois plus vite multiplie environ par quatre la distance de freinage.", "Sur route mouillée, la distance de freinage s’allonge nettement, parfois jusqu’à doubler."),
   p("Repère pratique : laisse au moins deux secondes entre le passage du véhicule devant toi et le tien à un même point fixe. Allonge ce délai par mauvais temps."), title="Distances : les repères"),
 S("exc", p("Pour les véhicules de plus de 7,5 t, le code fixe des distances : 15 m sur les ponts, et 50 m hors agglomération entre eux.", "art. 18")),
 S("cases", C("Brouillard épais sur une route limitée à 70 km/h. Tu vois à 40 m.", "Tu roules nettement moins vite : tu dois pouvoir t’arrêter dans la distance que tu vois.", "art. 10.1"),
   C("Un troupeau de moutons au bord de la route s’agite à ton approche.", "Tu ralentis et tu t’arrêtes si nécessaire.", "art. 10.3")),
 S("errors", L("Croire qu’on est en règle parce qu’on respecte le panneau. La vitesse adaptée peut être bien plus basse.", "Suivre de trop près un véhicule « parce que la file avance »")),
 S("sanc", p("Vitesse inadaptée aux circonstances : 2e degré. Inciter à la vitesse excessive : 4e degré.", "AR 2005, 2e degré", "AR 2005, 4e degré, 2°")),
 S("recap", L("La limite est un maximum.", "Toujours pouvoir s’arrêter devant un obstacle prévisible.", "Distance suffisante, deux secondes au minimum en repère.")),
]),
]

QS = [
Q("m4-1", "m4c1", "Wallonie, hors agglomération, route à une bande par sens, aucun panneau. Vitesse maximale ?", ["90 km/h", "70 km/h", "120 km/h"], 0, "La Wallonie applique 90 km/h hors agglomération sur ces routes.", [None, "70 km/h est la règle à Bruxelles et en Flandre.", "120 km/h exige une autoroute ou des sens séparés."], ["art. 11.2"], g=1),
Q("m4-2", "m4c1", "Flandre, hors agglomération, aucun panneau. Vitesse maximale ?", ["70 km/h", "90 km/h", "50 km/h"], 0, "70 km/h par défaut hors agglomération en Flandre.", [None, "90 km/h seulement si un C43 l’indique.", "50 km/h est la limite en agglomération."], ["art. 11.2"], g=1),
Q("m4-3", "m4c1", "Wallonie, chaussée à voie centrale hors agglomération. Vitesse maximale ?", ["70 km/h", "90 km/h", "50 km/h"], 0, "Sur une chaussée à voie centrale, la Wallonie applique 70 km/h.", [None, "Exception wallonne pour ce type de chaussée.", "Trop bas."], ["art. 11.2", "art. 75.3"], g=1, lvl=3),
Q("m4-4", "m4c1", "Jusqu’où vaut un panneau C43 « 70 » placé hors agglomération ?", ["Jusqu’au prochain carrefour, au prochain C43 ou à la limite d’une zone", "Sur 1 km", "Jusqu’à la fin de la Région"], 0, "Portée du C43 selon l’art. 68.3.", [None, "Aucune distance fixe.", "Sans fondement."], ["art. 68.3"], lvl=2),
Q("m4-5", "m4c1", "Quelle est la vitesse maximale d’un camion de plus de 3,5 t sur autoroute ?", ["90 km/h", "120 km/h", "100 km/h"], 0, "Les véhicules de plus de 3,5 t et les bus sont limités à 90 km/h sur autoroute.", [None, "120 km/h vaut pour les voitures.", "Ce chiffre n’existe pas dans le code."], ["art. 11.2"], lvl=3),
Q("m4-6", "m4c1", "Quelle est la vitesse maximale d’un cyclomoteur de classe B ?", ["45 km/h", "25 km/h", "50 km/h"], 0, "Classe B : 45 km/h.", [None, "25 km/h, c’est la classe A.", "Sans fondement."], ["art. 11.3"], lvl=2),
Q("m4-7", "m4c2", "Tu passes un F4a. Vitesse maximale ?", ["30 km/h", "50 km/h", "20 km/h"], 0, "F4a : début de zone 30.", [None, "La zone impose 30 km/h.", "20 km/h, c’est la zone résidentielle."], ["art. 22quater"], g=1),
Q("m4-8", "m4c2", "Tu franchis un dispositif surélevé signalé par F87. Vitesse maximale au passage ?", ["30 km/h", "20 km/h", "La limite de la route"], 0, "Au passage d’un dispositif surélevé, 30 km/h maximum.", [None, "La règle fixe 30 km/h.", "Le code fixe une limite spéciale."], ["art. 22ter"], g=1, lvl=2),
Q("m4-9", "m4c2", "Tu circules sur un chemin réservé (F99a) avec une autorisation. Vitesse maximale ?", ["30 km/h", "20 km/h", "50 km/h"], 0, "Sur les chemins réservés, 30 km/h maximum.", [None, "20 km/h vaut pour la zone résidentielle.", "Trop rapide."], ["art. 22quinquies"], g=1, lvl=3),
Q("m4-10", "m4c2", "Tu livres un colis dans une zone piétonne où tu es autorisé. À quelle vitesse ?", ["Au pas, en cédant le passage aux piétons", "20 km/h", "30 km/h"], 0, "Les véhicules admis roulent au pas et cèdent aux piétons.", [None, "C’est la zone résidentielle.", "Beaucoup trop vite."], ["art. 22sexies"], g=1, lvl=2),
Q("m4-11", "m4c2", "Dans une zone résidentielle, peux-tu stationner n’importe où ?", ["Non, seulement aux emplacements marqués P ou signalés", "Oui", "Oui, sur le trottoir"], 0, "Le stationnement y est limité aux emplacements marqués ou signalés.", [None, "La règle est restrictive.", "Interdit."], ["art. 22bis"], lvl=2),
Q("m4-12", "m4c3", "Des moutons au bord de la route montrent des signes de frayeur.", ["Je ralentis et m’arrête si nécessaire", "Je klaxonne pour les éloigner", "Je garde ma vitesse"], 0, "Le code demande de ralentir, et de s’arrêter s’ils s’effraient.", [None, "Le klaxon aggraverait leur frayeur.", "Contraire à l’art. 10.3."], ["art. 10.3"]),
Q("m4-13", "m4c3", "Tu dois freiner fort. Que dois-tu faire en plus, si possible ?", ["Le signaler (feux de stop ou bras)", "Mettre le clignotant droit", "Klaxonner"], 0, "Un ralentissement important se signale par les feux de stop ou le bras.", [None, "Le clignotant indique un changement de direction.", "Inutile ici."], ["art. 10.2"], lvl=2),
Q("m4-14", "m4c3", "Tu roules deux fois plus vite. Ta distance de freinage…", ["Est environ multipliée par quatre", "Double", "Reste la même"], 0, "Elle croît avec le carré de la vitesse.", [None, "Elle augmente plus vite que la vitesse.", "Elle augmente fortement."], [], src=(), lvl=2),
Q("m4-15", "m4c3", "Pousser un autre conducteur à rouler trop vite est une infraction du…", ["4e degré", "2e degré", "1er degré"], 0, "C’est une infraction du 4e degré.", [None, "Plus grave.", "Beaucoup plus grave."], ["art. 10.4", "AR 2005, 4e degré, 2°"], src=("AR1975", "AR2005"), g=1, lvl=3),
]
for q in QS:
    if q["id"] == "m4-14": q["status"] = "conseil"; q["refs"] = []; q["sources"] = []

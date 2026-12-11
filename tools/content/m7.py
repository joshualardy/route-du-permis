from lib import *

MODULE = {"id": "m7", "n": 7, "name": "Autoroutes et routes particulières", "sub": "Autoroute, couloir de secours, tunnels, passages à niveau, travaux, panne."}

CH = [
chapter("m7c1", "Rouler sur l’autoroute", [
 S("def", D("Autoroute", "Elle commence au signal F5 et finit au F7.", "art. 2.3"), D("Bande d’arrêt d’urgence", "La bande à droite de la chaussée d’une autoroute ou d’une route pour automobiles.", "art. 2.62"), SG("F5", "F7")),
 S("rule", p("L’accès est interdit aux piétons, cyclistes, cyclomoteurs, animaux, véhicules incapables d’atteindre 70 km/h, véhicules agricoles, quadricycles sans habitacle et véhicules remorqués par une attache de fortune. On entre et on sort seulement aux endroits prévus.", "art. 21.1"),
   p("Vitesse : 120 km/h maximum, 70 km/h minimum sauf C43 plus bas.", "art. 11.2", "art. 21.2"),
   p("Tu te tiens le plus à droite possible et tu reviens à droite après un dépassement. Avec trois bandes ou plus, les camions de plus de 3,5 t et les bus restent sur les deux bandes de droite.", "art. 9.3.1", "art. 21.3")),
 S("ban", L("Emprunter les raccordements transversaux (passages dans la berme), faire demi-tour, rouler en marche arrière ou à contresens : 4e degré.", "S’arrêter ou stationner ailleurs que sur les aires signalées par E9a.", "Remorquer avec une attache de fortune.", refs=("art. 21.4", "AR 2005, 4e degré, 5°"))),
 S("how", p("Une file qui avance plus vite qu’une autre en circulation dense ne dépasse pas.", "art. 16.2"), p("Les feux au-dessus des bandes (croix rouge, flèche verte, flèche orange oblique) s’appliquent à chaque bande.", "art. 62bis")),
 S("cases", C("Tu as raté ta sortie.", "Tu continues jusqu’à la sortie suivante. Marche arrière et demi-tour sont des infractions du 4e degré.", "art. 21.4"),
   C("Tu es fatigué et veux t’arrêter.", "Sur une aire de repos signalée par E9a, pas sur la bande d’arrêt d’urgence.", "art. 21.4")),
 S("recap", L("Accès réservé aux véhicules rapides.", "120 maximum, 70 minimum.", "Jamais de demi-tour ni de marche arrière.")),
]),
chapter("m7c2", "Bande d’arrêt d’urgence, couloir de secours et embouteillages", [
 S("rule", p("Circuler sur la bande d’arrêt d’urgence est interdit. Seuls peuvent l’utiliser : les véhicules prioritaires en mission urgente, les personnes et services requis pour un incident quand la circulation est très ralentie ou arrêtée, et les dépanneuses qui s’y rendent.", "art. 9.7"),
   p("Dans une file à l’arrêt ou presque, les conducteurs forment un couloir de secours. Sur deux bandes : la bande de gauche serre à gauche, celle de droite serre à droite. Sur plus de deux bandes : la bande de gauche serre à gauche, toutes les autres serrent à droite.", "art. 9.8")),
 S("how", SC({"type": "corridor"}, "Le couloir de secours (en jaune) passe entre la bande de gauche et toutes les autres."), title="En image"),
 S("how", {"t": "table", "head": ["Nombre de bandes", "Où se forme le couloir"], "rows": [["2", "Entre la bande de gauche et celle de droite"], ["3 ou plus", "Entre la bande la plus à gauche et les autres"]], "refs": ["art. 9.8"]},
   p("Les feux de détresse peuvent servir à signaler un accident imminent, par exemple à l’approche brutale d’une file arrêtée.", "art. 32bis")),
 S("sanc", p("Circuler sur la bande d’arrêt d’urgence sans y être autorisé : 3e degré.", "AR 2005, 3e degré, 3°/1")),
 S("traps", L("La bande d’arrêt d’urgence n’est pas une bande de dépassement, même dans un bouchon.", "Sur trois bandes, le couloir ne passe pas au milieu : il passe entre la bande de gauche et les deux autres.")),
 S("recap", L("Bande d’arrêt d’urgence : interdite sauf services listés.", "Couloir de secours : gauche à gauche, tous les autres à droite.")),
]),
chapter("m7c3", "Routes pour automobiles et tunnels", [
 S("rule", p("La route pour automobiles commence au F9 et finit au F11. Elle est réservée aux véhicules à moteur et à leurs remorques, sauf cyclomoteurs, véhicules agricoles, attelages forains et quadricycles sans habitacle.", "art. 2.4", "art. 22"),
   p("Comme sur autoroute, demi-tour, marche arrière, contresens, passages dans la berme et arrêt hors des aires prévues y sont interdits.", "art. 22", "art. 21.4"),
   SG("F9", "F11", "F8", "F52", "F52bis")),
 S("how", p("Le F8 annonce un tunnel de plus de 500 m. Arrêt et stationnement sont interdits sur la chaussée dans les tunnels. Les issues de secours sont signalées par F52 et F52bis (avec la distance).", "art. 71.2", "art. 24"),
   p("Les marchandises dangereuses peuvent être interdites dans certains tunnels par le signal C24a, avec une lettre B, C, D ou E selon la catégorie du tunnel.", "art. 68.3")),
 S("recap", L("F9 : route pour automobiles, mêmes interdictions qu’une autoroute.", "Tunnel : jamais d’arrêt sur la chaussée.")),
]),
chapter("m7c4", "Passages à niveau", [
 S("rule", p("Tu redoubles de prudence à l’approche d’un passage à niveau. Tu ne t’y engages pas si les barrières sont en mouvement ou fermées, si les feux rouges clignotent, si le signal sonore fonctionne, ou si la circulation risque de t’y immobiliser.", "art. 20"),
   p("Deux feux rouges clignotant alternativement : interdiction de franchir la ligne d’arrêt. Un feu blanc lunaire clignotant : passage autorisé.", "art. 64.2", "art. 64.3"),
   SG("A41", "A43", "A45", "A47")),
 S("ban", L("S’arrêter ou stationner sur un passage à niveau.", "Dépasser à l’approche d’un passage à niveau sans barrières.", "Circuler sur les voies ferrées en dehors de la chaussée.", refs=("art. 24", "art. 17.2", "art. 20"))),
 S("sanc", p("S’engager alors que les barrières bougent ou sont fermées, ou que les feux clignotent : 4e degré. S’y arrêter ou y stationner : 4e degré. S’engager alors qu’on risque d’y être immobilisé : 2e degré.", "AR 2005, 4e degré, 4° et 6°", "AR 2005, 2e degré")),
 S("recap", L("Feux rouges clignotants ou barrières qui bougent : arrêt.", "Jamais s’engager si la sortie n’est pas libre.", "A41 : avec barrières. A43 : sans. A45, A47 : au passage même.")),
]),
chapter("m7c5", "Travaux et déviations", [
 S("rule", p("Les marques orange provisoires ont le même sens que les blanches et les remplacent au même endroit.", "art. 73.1", "art. 73.4"),
   p("Les signaux à fond jaune annoncent les modifications de bandes et les déviations.", "art. 71.2"),
   SG("A31", "F79", "F81", "F83", "F97", "F39", "F41", "F47")),
 S("must", p("Tu ne mets pas en danger les ouvriers qui travaillent sur la route et tu ne les gênes pas.", "art. 7.2"), p("Une limitation C43 placée sur un chantier vaut comme toute autre limitation.", "art. 68.3")),
 S("sanc", p("Franchir une ligne orange continue : 3e degré.", "AR 2005, 3e degré, 46°")),
 S("recap", L("Orange avant blanc.", "F39 et F41 : déviation. F47 : fin des travaux.")),
]),
chapter("m7c6", "Panne et véhicule immobilisé", [
 S("rule", p("Un véhicule en panne se range comme un véhicule à l’arrêt. Il est signalé par un triangle de danger placé à au moins 30 m sur une route ordinaire, et à au moins 100 m sur autoroute.", "art. 51", "art. 51.2"),
   p("Sur autoroute, le conducteur porte un gilet de sécurité réfléchissant quand il sort de son véhicule immobilisé.", "art. 51.4"),
   p("Les feux de détresse servent notamment à signaler un véhicule immobilisé.", "art. 32bis", "art. 51")),
 S("must", L("Allumer les feux de détresse.", "Enfiler le gilet avant de sortir sur autoroute.", "Placer le triangle à la bonne distance.", "Faire passer les passagers derrière la glissière.", refs=("art. 51",)), note("Faire sortir les passagers par le côté droit et les mettre derrière la glissière est un conseil de sécurité ; le code impose le triangle et le gilet.", "conseil")),
 S("recap", L("Triangle : 30 m sur route, 100 m sur autoroute.", "Gilet obligatoire sur autoroute.")),
]),
]

QS = [
Q("m7-1", "m7c1", "Qui peut circuler sur l’autoroute ?", ["Une voiture capable de rouler à plus de 70 km/h", "Un tracteur agricole", "Un cyclomoteur de classe B"], 0, "L’accès est réservé aux véhicules capables d’atteindre 70 km/h, hors véhicules agricoles et cyclomoteurs.", [None, "Les véhicules agricoles sont exclus.", "Les cyclomoteurs sont exclus."], ["art. 21.1"]),
Q("m7-2", "m7c1", "Peux-tu t’arrêter sur une aire signalée par E9a sur l’autoroute ?", ["Oui, c’est prévu pour ça", "Non, jamais d’arrêt sur autoroute", "Seulement en cas de panne"], 0, "L’arrêt est permis sur les aires E9a.", [None, "Les aires sont l’exception prévue.", "Pas besoin de panne."], ["art. 21.4"], lvl=2),
Q("m7-3", "m7c1", "Autoroute à trois bandes. Un camion de 12 t peut-il rouler sur la bande de gauche ?", ["Non, il reste sur les deux bandes de droite", "Oui", "Oui, pour dépasser"], 0, "Avec trois bandes ou plus, les véhicules de plus de 3,5 t restent sur les deux bandes de droite, sauf F13 ou F15.", [None, "Le code l’interdit.", "Même pour dépasser."], ["art. 21.3"], lvl=3),
Q("m7-4", "m7c2", "Bouchon sur une autoroute à deux bandes. Où te places-tu si tu es sur la bande de gauche ?", ["Je serre à gauche", "Je serre à droite", "Je reste au milieu"], 0, "Bande de gauche à gauche, bande de droite à droite : le couloir de secours se forme au milieu.", [None, "C’est la bande de droite qui serre à droite.", "Il faut libérer le couloir."], ["art. 9.8"]),
Q("m7-5", "m7c2", "Bouchon sur trois bandes. Tu es sur la bande du milieu.", ["Je serre à droite", "Je serre à gauche", "Je change de bande"], 0, "Sur plus de deux bandes, seule la bande de gauche serre à gauche ; toutes les autres serrent à droite.", [None, "Seule la bande de gauche serre à gauche.", "Inutile et dangereux."], ["art. 9.8"], lvl=2),
Q("m7-6", "m7c2", "Une dépanneuse se rend à un accident par la bande d’arrêt d’urgence.", ["C’est permis", "C’est interdit", "Seulement avec une escorte de police"], 0, "Les dépanneuses qui se rendent à un incident font partie des exceptions.", [None, "Exception prévue.", "Sans fondement."], ["art. 9.7"], lvl=3),
Q("m7-7", "m7c3", "Une route pour automobiles (F9) est-elle accessible aux cyclomoteurs ?", ["Non", "Oui", "Seulement de jour"], 0, "Les cyclomoteurs en sont exclus.", [None, "Le code les exclut.", "Sans fondement."], ["art. 22"]),
Q("m7-8", "m7c3", "Peux-tu faire demi-tour sur une route pour automobiles ?", ["Non", "Oui, s’il y a une ouverture", "Oui, la nuit"], 0, "Les interdictions de l’autoroute s’y appliquent, dont le demi-tour.", [None, "Interdit.", "Interdit."], ["art. 22", "art. 21.4", "AR 2005, 4e degré, 5°"], src=("AR1975", "AR2005"), g=1, lvl=2),
Q("m7-9", "m7c3", "Que signifie ce panneau ?", ["Tunnel de plus de 500 m", "Pont", "Passage souterrain pour piétons"], 0, "F8 : tunnel de plus de 500 m.", [None, "Le pont mobile est un triangle A9.", "Ce passage est le F51."], ["art. 71.2"], typ="sign", sign="F8"),
Q("m7-10", "m7c4", "Passage à niveau : les barrières commencent à descendre. Tu es à 10 m.", ["Je m’arrête", "J’accélère pour passer", "Je passe prudemment"], 0, "Interdiction de s’engager quand les barrières sont en mouvement.", [None, "4e degré et danger mortel.", "Interdit."], ["art. 20", "AR 2005, 4e degré, 4°"], src=("AR1975", "AR2005"), g=1),
Q("m7-11", "m7c4", "Les barrières sont levées, mais la file est arrêtée juste après le passage à niveau.", ["J’attends avant le passage", "Je m’engage et j’attends sur les voies", "Je klaxonne"], 0, "On ne s’engage pas si on risque d’être immobilisé sur le passage.", [None, "Tu risquerais de rester bloqué sur les voies.", "Inutile."], ["art. 20"], lvl=2),
Q("m7-12", "m7c4", "Où est placé le signal A45 (croix de Saint-André) ?", ["Au passage à niveau même ou tout près", "150 m avant", "300 m avant"], 0, "A45 et A47 sont placés au passage même.", [None, "Les autres signaux A sont à environ 150 m.", "Sans fondement."], ["art. 66.2"], lvl=2),
Q("m7-13", "m7c5", "Ligne orange continue sur un chantier, à côté d’une ligne blanche discontinue.", ["Je ne franchis pas la ligne orange", "Je suis la blanche", "Je choisis"], 0, "Les marques orange annulent les blanches au même endroit.", [None, "La blanche ne compte plus.", "Pas de choix."], ["art. 73.4", "AR 2005, 3e degré, 46°"], src=("AR1975", "AR2005"), g=1, lvl=2),
Q("m7-14", "m7c6", "Panne sur une route ordinaire hors agglomération. À quelle distance places-tu le triangle ?", ["Au moins 30 m", "Au moins 100 m", "10 m"], 0, "30 m sur une route ordinaire, 100 m sur autoroute.", [None, "100 m, c’est sur autoroute.", "Trop près."], ["art. 51.2"]),
Q("m7-15", "m7c6", "Panne sur l’autoroute. Le gilet réfléchissant est-il obligatoire pour sortir ?", ["Oui", "Non, seulement conseillé", "Seulement la nuit"], 0, "Sur autoroute, le gilet est obligatoire pour sortir du véhicule immobilisé.", [None, "Le code l’impose.", "De jour aussi."], ["art. 51.4"]),
]

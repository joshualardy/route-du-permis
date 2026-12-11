from lib import *

MODULE = {"id": "m6", "n": 6, "name": "Arrêt et stationnement", "sub": "Où et comment s’arrêter ou se garer, et ce qui est interdit."}

CH = [
chapter("m6c1", "S’arrêter et se garer correctement", [
 S("def", D("Arrêt", "L’immobilisation le temps de faire monter ou descendre des personnes, ou de charger ou décharger des choses.", "art. 2.22"),
   D("Stationnement", "Toute immobilisation plus longue. Faire le plein ou recharger un véhicule électrique compte comme du stationnement.", "art. 2.23")),
 S("rule", p("Tu te ranges à droite par rapport à ton sens de marche. Sur une chaussée à sens unique, les deux côtés sont permis.", "art. 23.1"),
   p("Hors chaussée, tu te ranges sur l’accotement de plain-pied, et hors agglomération sur tout accotement. Si des piétons utilisent l’accotement, tu leur laisses au moins 1,50 m. Si l’accotement est trop étroit, tu te mets en partie dessus et en partie sur la chaussée. Sans accotement praticable, tu restes sur la chaussée.", "art. 23.1"),
   p("Sur la chaussée : le plus loin possible de l’axe, parallèlement au bord (sauf aménagement contraire), en une seule file.", "art. 23.2")),
 S("how", p("Vélos, engins de déplacement, cyclomoteurs à deux roues et motos se rangent hors chaussée et hors des bandes de stationnement, sans gêner, sauf aux endroits prévus.", "art. 23.3"),
   p("Avant d’ouvrir une portière, de la laisser ouverte, de monter ou de descendre, tu t’assures que ça ne crée ni danger ni gêne, surtout pour les piétons et les deux-roues.", "art. 28"),
   p("Entre la tombée et le lever du jour, un véhicule à l’arrêt ou en stationnement sur la chaussée doit être signalé par ses feux de position, sauf si l’éclairage public le rend visible à environ 100 m. En agglomération, un feu de stationnement peut suffire si le véhicule est parallèle à l’axe.", "art. 31"),
   p("En quittant ton véhicule, tu prends les précautions contre les accidents et le vol.", "art. 8.5")),
 S("cases", C("Tu déposes ton ami devant la gare, moteur tournant, une minute.", "C’est un arrêt, tant que tu restes le temps qu’il descende.", "art. 2.22"),
   C("Tu recharges ta voiture électrique à une borne en rue.", "C’est du stationnement : les règles de stationnement s’appliquent.", "art. 2.23")),
 S("recap", L("À droite, parallèle, une seule file, loin de l’axe.", "1,50 m pour les piétons si tu es sur l’accotement.", "Portière : regarder avant d’ouvrir.")),
]),
chapter("m6c2", "Les interdictions", [
 S("rule", p("L’arrêt et le stationnement sont interdits partout où le véhicule peut gêner ou mettre en danger. Le code cite notamment :", "art. 24"),
   TB(["Arrêt ET stationnement interdits"], ["Sur les trottoirs, et en agglomération sur les accotements en saillie (sauf règlement local)"], ["Sur les pistes cyclables, et à moins de 5 m de l’endroit où cyclistes et cyclomotoristes quittent la piste pour la chaussée"], ["Sur les passages à niveau"], ["Sur les passages pour piétons ou cyclistes, et à moins de 5 m avant"], ["Sur la chaussée dans les passages inférieurs, les tunnels et sous les ponts (sauf règlement local)"], ["Près du sommet d’une côte ou dans un virage sans visibilité suffisante"], ["À moins de 5 m d’un carrefour (prolongement du bord de la chaussée transversale), sauf règlement local"], ["À moins de 20 m avant les feux d’un carrefour (sauf règlement local)"], ["À moins de 20 m avant un feu placé hors carrefour, ou avant un signal routier"], ["Sur les dispositifs surélevés (sauf règlement local)"], refs=("art. 24",)),
   p("Les distances de 20 m avant un feu hors carrefour ou un signal ne visent pas les véhicules de 1,65 m de haut maximum, si le bas du signal est à 2 m au moins.", "art. 24")),
 S("ban", TB(["Stationnement interdit (l’arrêt reste possible)"], ["À moins de 1 m devant ou derrière un autre véhicule, ou en le bloquant"], ["À moins de 15 m de part et d’autre d’un arrêt de bus, de tram ou de trolleybus"], ["Devant les accès carrossables, sauf pour le véhicule dont la plaque y est affichée"], ["Là où piétons ou cyclistes devraient aller sur la chaussée pour contourner ton véhicule"], ["Là où tu gênes l’accès à des emplacements hors chaussée, ou le passage des trams"], ["Si le passage libre sur la chaussée descend sous 3 m"], ["Hors agglomération, sur une voie avec B9"], ["Sur une chaussée divisée en bandes de circulation (sauf emplacements E9a ou E9b)"], ["Le long d’une ligne jaune discontinue"], ["Du côté opposé à un véhicule déjà garé, si le croisement devient difficile"], ["Sur les emplacements pour personnes handicapées, sans la carte"], refs=("art. 25.1",)),
   p("Il est interdit d’exposer un véhicule sur la voie publique pour le vendre ou le louer.", "art. 25.2"),
   p("Zébras (îlots, zones d’évitement) et damier : ni circulation, ni arrêt, ni stationnement.", "art. 77.4", "art. 77.8")),
 S("traps", L("5 m avant un passage pour piétons, 5 m d’un carrefour, 15 m d’un arrêt de bus, 20 m avant un feu.", "Le trottoir est interdit à l’arrêt aussi, pas seulement au stationnement.", "Hors agglomération sur une route B9 : pas de stationnement sur la chaussée.")),
 S("sanc", p("Arrêt ou stationnement sur un passage à niveau : 4e degré. Stationnement gênant ou dangereux : 2e degré.", "AR 2005, 4e degré, 6°", "AR 2005, 2e degré")),
 S("recap", L("Arrêt et stationnement interdits : trottoir, piste cyclable, passages, carrefours, tunnels, passages à niveau.", "Stationnement interdit : arrêts de bus (15 m), accès de garage, passage libre sous 3 m, ligne jaune discontinue.")),
]),
chapter("m6c3", "Stationnement réglementé", [
 S("rule", p("En zone bleue, les jours ouvrables de 9 h à 18 h sauf autre indication, tu poses un disque de stationnement sur la face intérieure du pare-brise, flèche sur le trait qui suit ton heure d’arrivée. Tu peux rester 2 heures maximum, et tu ne modifies pas le disque avant de repartir.", "art. 27.1.1", "art. 27.1.2", "art. 27.1.3"),
   p("Aux parcmètres et horodateurs, tu suis les conditions affichées. Si l’appareil est en panne, tu utilises le disque.", "art. 27.3.1"),
   p("Les titulaires d’une carte de riverain ou d’une carte communale la placent sur le pare-brise : elle remplace le disque. La commune peut aussi contrôler par la plaque d’immatriculation, sans carte.", "art. 27.1.4", "art. 27quater"),
   SG("E9a", "E1", "E3", "E5", "E7", "E11")),
 S("how", p("Emplacements pour personnes handicapées : réservés aux titulaires de la carte spéciale, posée sur le pare-brise. Cette carte lève aussi les limites de durée et remplace le disque.", "art. 27bis", "art. 27.4"),
   p("Stationnement alterné semi-mensuel (E11) : du 1er au 15, côté des numéros impairs. Du 16 à la fin du mois, côté pair. On change le dernier jour de la période, entre 19 h 30 et 20 h.", "art. 26"),
   TB(["Durée maximale", "Pour"], ["24 heures consécutives", "Véhicules hors d’état de circuler et remorques"], ["8 heures consécutives en agglomération", "Véhicules et remorques de plus de 7,5 t (sauf E9a, E9c, E9d)"], ["3 heures consécutives", "Véhicules publicitaires"], refs=("art. 27.5",))),
 S("traps", L("Le disque se règle sur le trait qui suit l’heure d’arrivée, pas sur l’heure exacte.", "Plusieurs motos sur un même emplacement de voiture ne paient qu’une fois.", refs=("art. 27.1.2", "art. 27.3.1"))),
 S("recap", L("Zone bleue : disque, 9 h-18 h en semaine, 2 h maximum.", "Carte de riverain ou carte handicapé : elles remplacent le disque.", "E11 : impair la première quinzaine, pair la seconde.")),
]),
chapter("m6c4", "Enlèvement et immobilisation", [
 S("rule", p("Un agent qualifié peut te demander de déplacer ton véhicule à l’arrêt ou en stationnement. Si tu refuses ou si tu es absent, il peut le faire déplacer à tes risques et frais. Exception : il ne peut pas faire déplacer d’office une voiture correctement garée en ton absence.", "art. 4.4"),
   p("Un sabot peut immobiliser ton véhicule en cas d’infraction aux règles de zone bleue, de stationnement payant ou de places réservées.", "art. 27quinquies")),
 S("sanc", p("Ne pas déplacer ton véhicule quand un agent te le demande : 3e degré.", "AR 2005, 3e degré, 2°")),
 S("recap", L("Agent : tu déplaces ton véhicule.", "Sabot possible pour la zone bleue, le payant et les places réservées.")),
]),
]

QS = [
Q("m6-1", "m6c2", "Peux-tu t’arrêter sur un trottoir pour décharger un colis ?", ["Non", "Oui, brièvement", "Oui, avec les feux de détresse"], 0, "Le trottoir est interdit à l’arrêt comme au stationnement (sauf règlement local).", [None, "L’arrêt aussi est interdit.", "Les feux ne changent rien."], ["art. 24"]),
Q("m6-2", "m6c2", "À quelle distance d’un arrêt de bus le stationnement est-il interdit ?", ["15 m de part et d’autre", "5 m avant", "20 m avant"], 0, "15 m de chaque côté de l’arrêt.", [None, "5 m concerne les passages pour piétons et les carrefours.", "20 m concerne les feux."], ["art. 25.1"]),
Q("m6-3", "m6c2", "À quelle distance avant un feu de carrefour l’arrêt et le stationnement sont-ils interdits ?", ["20 m", "5 m", "15 m"], 0, "20 m avant un feu.", [None, "Distance des carrefours et passages.", "Distance des arrêts de bus."], ["art. 24"], lvl=2),
Q("m6-4", "m6c2", "Tu stationnes et il ne reste que 2,50 m de passage sur la chaussée.", ["C’est interdit", "C’est permis la nuit", "C’est permis si je laisse mes feux"], 0, "Il faut laisser au moins 3 m de passage libre.", [None, "Aucune exception horaire.", "Les feux ne changent rien."], ["art. 25.1"], lvl=2),
Q("m6-5", "m6c2", "Hors agglomération, sur une route signalée B9. Peux-tu stationner sur la chaussée ?", ["Non", "Oui", "Seulement la nuit"], 0, "Interdit hors agglomération sur une voie avec B9.", [None, "Le code l’interdit.", "Sans fondement."], ["art. 25.1"], lvl=3),
Q("m6-6", "m6c2", "Tu laisses 50 cm entre ta voiture et celle de devant.", ["C’est interdit : au moins 1 m", "C’est permis", "C’est permis si je peux sortir"], 0, "Le stationnement est interdit à moins de 1 m d’un autre véhicule.", [None, "La distance minimale est d’1 m.", "La règle protège la sortie des autres."], ["art. 25.1"], lvl=2),
Q("m6-7", "m6c2", "Peux-tu t’arrêter dans un tunnel pour regarder ton GPS ?", ["Non", "Oui, avec les feux de détresse", "Oui, sur la droite"], 0, "Arrêt et stationnement sont interdits sur la chaussée dans les tunnels.", [None, "Interdit.", "Interdit."], ["art. 24"]),
Q("m6-8", "m6c2", "S’arrêter sur un passage à niveau est une infraction du…", ["4e degré", "2e degré", "1er degré"], 0, "4e degré.", [None, "Beaucoup plus grave.", "Beaucoup plus grave."], ["art. 24", "AR 2005, 4e degré, 6°"], src=("AR1975", "AR2005"), g=1, lvl=3),
Q("m6-9", "m6c1", "Tu stationnes sur l’accotement hors agglomération. Des piétons l’utilisent.", ["Je leur laisse au moins 1,50 m", "Je leur laisse 1 m", "Ils iront sur la chaussée"], 0, "Il faut laisser une bande praticable d’au moins 1,50 m.", [None, "Insuffisant.", "Contraire à la règle."], ["art. 23.1"], lvl=2),
Q("m6-10", "m6c1", "De nuit, ta voiture est garée sur la chaussée, dans une rue mal éclairée.", ["Je laisse les feux de position allumés", "Aucun feu n’est nécessaire", "Je mets les feux de croisement"], 0, "Sans éclairage public suffisant, le véhicule doit être signalé par ses feux de position.", [None, "Obligatoire si l’éclairage ne le rend pas visible à 100 m.", "Les feux de position suffisent."], ["art. 31"], lvl=3),
Q("m6-11", "m6c3", "Tu arrives à 10 h 20 en zone bleue. Où mets-tu la flèche du disque ?", ["Sur le trait qui suit 10 h 20 (10 h 30)", "Sur 10 h", "Sur 12 h 20"], 0, "La flèche se met sur le trait qui suit l’heure d’arrivée.", [None, "C’est le trait suivant.", "Tu indiques l’arrivée, pas le départ."], ["art. 27.1.2"], lvl=2),
Q("m6-12", "m6c3", "En zone bleue sans autre indication, le disque est obligatoire…", ["Les jours ouvrables de 9 h à 18 h", "Tous les jours de 8 h à 20 h", "Seulement le samedi"], 0, "Jours ouvrables, 9 h à 18 h.", [None, "Les horaires du code sont 9 h-18 h en semaine.", "Sans fondement."], ["art. 27.1.2"]),
Q("m6-13", "m6c3", "L’horodateur est en panne.", ["J’utilise le disque de stationnement", "Je stationne gratuitement sans limite", "Je ne peux pas stationner"], 0, "Appareil hors service : on utilise le disque.", [None, "Le disque s’applique.", "Le stationnement reste permis."], ["art. 27.3.1"], lvl=2),
Q("m6-14", "m6c3", "E11 est placé à l’entrée de l’agglomération. Le 10 du mois, où stationnes-tu ?", ["Du côté des numéros impairs", "Du côté pair", "Des deux côtés"], 0, "Du 1er au 15 : côté impair.", [None, "Le côté pair, c’est du 16 à la fin du mois.", "Un seul côté."], ["art. 26"], lvl=3),
Q("m6-15", "m6c3", "Combien de temps un véhicule hors d’état de circuler peut-il stationner sur la voie publique ?", ["24 heures consécutives maximum", "8 heures", "Sans limite"], 0, "24 heures consécutives.", [None, "8 heures concerne les plus de 7,5 t en agglomération.", "Il y a une limite."], ["art. 27.5.1"], lvl=3),
Q("m6-16", "m6c4", "Un agent te demande de déplacer ta voiture. Tu refuses.", ["C’est une infraction du 3e degré", "C’est permis si je suis bien garé", "Rien ne se passe"], 0, "Refuser est une infraction du 3e degré.", [None, "Tu dois obéir.", "Il peut aussi la faire déplacer à tes frais."], ["art. 4.4", "AR 2005, 3e degré, 2°"], src=("AR1975", "AR2005"), g=1, lvl=2),
]

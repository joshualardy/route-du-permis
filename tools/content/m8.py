from lib import *

MODULE = {"id": "m8", "n": 8, "name": "Usagers vulnérables", "sub": "Piétons, enfants, cyclistes, motards, transports en commun, animaux."}
def X(**k): k.setdefault("type", "x"); return k

CH = [
chapter("m8c1", "Les piétons", [
 S("rule", p("Tu ne mets pas en danger les piétons sur un trottoir, un accotement, un refuge, un chemin réservé, dans une zone résidentielle, de rencontre ou piétonne, ni ceux qui marchent sur la chaussée dans les conditions prévues.", "art. 40.1"),
   p("Passage non réglé : tu approches à allure modérée et tu cèdes le passage aux piétons qui s’y engagent ou s’apprêtent à le faire. Passage réglé par un agent ou des feux : tu laisses les piétons engagés terminer leur traversée, et tu t’arrêtes avant le passage si ton sens est fermé.", "art. 40.4.2", "art. 40.4.1"),
   p("Tu ne t’engages pas sur un passage pour piétons si tu risques d’y être immobilisé.", "art. 40.5"),
   p("Pour longer ou dépasser un piéton sur la chaussée : au moins 1 m d’écart en agglomération, 1,5 m hors agglomération.", "art. 40.7")),
 S("how", p("Le piéton utilise, dans l’ordre : le trottoir, l’accotement, la piste cyclable si rien d’autre n’existe, puis le bord de la chaussée. Il traverse perpendiculairement à l’axe de la chaussée et respecte ses feux.", "art. 42"),
   note("Les règles des piétons t’aident à prévoir leur comportement. Elles ne t’autorisent jamais à les mettre en danger quand ils se trompent.", "info")),
 S("sanc", p("Ne pas céder aux piétons engagés ou sur le point de s’engager, ou mettre en danger des piétons protégés : 3e degré.", "AR 2005, 3e degré, 23°, 26° et 27°")),
 S("recap", L("Sur le point de s’engager suffit.", "Au feu vert aussi, le piéton engagé termine.", "1 m d’écart en ville, 1,5 m dehors.")),
]),
chapter("m8c2", "Enfants, personnes âgées et personnes handicapées", [
 S("rule", p("Tu redoubles de prudence en présence d’enfants, de personnes âgées ou handicapées, notamment aveugles accompagnés d’un chien ou munis d’une canne blanche ou jaune. Tu ralentis, et tu t’arrêtes si nécessaire.", "art. 40.2", "art. 7.1"),
   p("Il est interdit de couper un groupe d’enfants, d’écoliers, de personnes handicapées ou âgées. Tu obéis aux surveillants habilités qui arrêtent la circulation avec un disque C3.", "art. 40bis"),
   SG("A23", "F4a", "C3")),
 S("how", p("Abords d’école : zone signalée par F4a et F4b avec A23, limitée à 30 km/h.", "art. 2.37"), p("Rue réservée au jeu : toute la largeur est aux enfants qui jouent. Les véhicules admis roulent au pas et cèdent aux joueurs.", "art. 22septies")),
 S("cases", C("Un ballon roule sur la chaussée entre deux voitures garées.", "Tu ralentis fortement et tu te prépares à t’arrêter : un enfant peut suivre.", "art. 40.2"),
   C("Un surveillant scolaire lève un disque C3 devant le passage.", "Tu t’arrêtes. Tu dois lui obéir.", "art. 40bis")),
 S("sanc", p("Couper un groupe d’enfants ou de personnes âgées, ou désobéir à un surveillant habilité : 3e degré.", "AR 2005, 3e degré, 28° et 29°")),
 S("recap", L("Enfants, aînés, personnes handicapées : prudence accrue, arrêt si nécessaire.", "Surveillant avec C3 : arrêt.")),
]),
chapter("m8c3", "Cyclistes et engins de déplacement", [
 S("rule", p("Tu ne mets pas en danger un cycliste ou un cyclomotoriste. Pour le dépasser ou le longer : au moins 1 m en agglomération, 1,5 m hors agglomération. Tu redoubles de prudence avec les enfants et les aînés à vélo, et tu approches des passages pour cyclistes à allure modérée.", "art. 40ter"),
   p("En tournant, tu cèdes le passage aux cyclistes qui suivent la même voie sur la piste cyclable.", "art. 19.4"),
   p("En traversant une piste cyclable (sortie de garage, parking), tu cèdes aux cyclistes qui y circulent.", "art. 12.4bis")),
 S("how", L("Les cyclistes peuvent rouler à deux de front, sauf quand le croisement devient impossible ; hors agglomération, ils se mettent alors en file.", "Les enfants de moins de 10 ans peuvent toujours rouler à vélo sur le trottoir.", "Hors agglomération, les cyclistes peuvent utiliser les trottoirs et accotements surélevés.", "Les utilisateurs d’engins de déplacement plus rapides que le pas suivent les règles des cyclistes.", refs=("art. 43.2", "art. 9.1.2", "art. 7bis")),
   SG("D7", "D9", "D10", "F111", "B22", "B23", "F14", "F50bis")),
 S("cases", C("Deux cyclistes roulent côte à côte en ville devant toi.", "C’est permis. Tu les dépasses avec 1 m d’écart quand c’est possible, sinon tu attends.", "art. 43.2", "art. 40ter"),
   C("Tu ouvres ta portière côté rue.", "Tu regardes d’abord derrière toi : un cycliste peut arriver.", "art. 28")),
 S("sanc", p("Mettre en danger un cycliste ou ne pas respecter l’écart : 3e degré.", "AR 2005, 3e degré, 30°")),
 S("recap", L("1 m en ville, 1,5 m dehors.", "Deux de front permis.", "Moins de 10 ans : trottoir permis.")),
]),
chapter("m8c4", "Motocyclistes", [
 S("rule", L("Les motos et cyclomoteurs à deux roues roulent en permanence avec le feu de croisement allumé.", "Les motards peuvent remonter les files à 50 km/h maximum et 20 km/h de plus que la file.", "Sur une chaussée sans marquage, ils peuvent utiliser toute la largeur de leur moitié droite ; sur une bande marquée, toute la largeur de la bande.", "Conducteur et passager portent un casque homologué, des gants, une veste à manches longues, un pantalon et des bottes protégeant les chevilles.", refs=("art. 30bis", "art. 16.2bis", "art. 9.3.2", "art. 36"))),
 S("must", p("Avant de changer de bande ou de tourner, regarde dans l’angle mort : une moto peut remonter la file.", "art. 16.4", "art. 19.1")),
 S("recap", L("Feu de croisement de jour pour les deux-roues motorisés.", "Remontée de files permise, encadrée.")),
]),
chapter("m8c5", "Transports en commun", [
 S("rule", p("Tu cèdes le passage aux véhicules sur rails et tu dégages la voie ferrée.", "art. 12.1"),
   p("En agglomération, quand un bus ou un trolleybus signale qu’il quitte son arrêt, tu ralentis et tu t’arrêtes si nécessaire pour le laisser partir.", "art. 39"),
   p("Tu ralentis pour longer un bus, un autocar ou un tram à l’arrêt. S’il n’y a pas de refuge, tu t’arrêtes pour laisser monter et descendre les voyageurs, puis tu repars à allure modérée.", "art. 40.3.1", "art. 40.3.2"),
   SC(X(me={"from": "s", "to": "s"}, cars=[{"from": "w", "to": "s", "label": "Tram", "kind": "tram"}]), "Le tram passe d’abord, d’où qu’il vienne.")),
 S("ban", L("Stationner à moins de 15 m d’un arrêt de bus ou de tram.", "Rouler sur une bande bus, sauf pour contourner un obstacle, tourner à l’approche immédiate du carrefour, la traverser au carrefour ou rejoindre une propriété ou un stationnement.", refs=("art. 25.1", "art. 72.5"))),
 S("sanc", p("Ne pas ralentir le long d’un bus à l’arrêt, ou ne pas s’arrêter quand il n’y a pas de refuge : 3e degré.", "AR 2005, 3e degré, 24° et 25°")),
 S("recap", L("Tram : prioritaire.", "Bus qui quitte l’arrêt en ville : tu le laisses partir.", "Tram ou bus à l’arrêt sans refuge : tu t’arrêtes.")),
]),
chapter("m8c6", "Véhicules lents, animaux, cavaliers et cortèges", [
 S("rule", p("Près d’animaux sur la route, tu ralentis, et tu t’arrêtes s’ils montrent des signes de frayeur.", "art. 10.3"),
   p("Il est interdit de couper une colonne militaire, un cortège, une procession, une course cycliste ou un groupe de motocyclistes ou de cavaliers. Tu obéis aux signaleurs et aux chefs de groupe.", "art. 41"),
   p("Les tracteurs agricoles utilisent leurs feux orange clignotants de nuit, par mauvaise visibilité, et en permanence sur les routes de plus de deux bandes.", "art. 32.2"),
   SG("A27", "A29", "C15", "D13", "F99c")),
 S("how", p("Un tracteur roule lentement et peut tourner sans prévenir vers un champ. Tu ne le dépasses que si la visibilité et l’écart le permettent.", "art. 16.4", "art. 17.1")),
 S("sanc", p("Couper un cortège ou une course, ou désobéir aux signaleurs : 3e degré.", "AR 2005, 3e degré, 31° à 33°")),
 S("recap", L("Animaux effrayés : arrêt.", "Cortège : on ne le coupe pas.")),
]),
]

QS = [
Q("m8-1", "m8c1", "Passage pour piétons réglé par des feux. Ton feu passe au vert, un piéton est encore au milieu.", ["Je le laisse terminer sa traversée", "Je passe, j’ai le vert", "Je klaxonne pour qu’il se presse"], 0, "Le piéton engagé termine sa traversée à allure normale.", [None, "Le vert ne t’autorise pas à le gêner.", "Il traverse à son allure."], ["art. 40.4.1", "AR 2005, 3e degré, 26°"], src=("AR1975", "AR2005"), g=1),
Q("m8-2", "m8c1", "Un piéton marche sur le bord de la chaussée en agglomération. Écart minimum pour le dépasser ?", ["1 m", "50 cm", "1,5 m"], 0, "1 m en agglomération.", [None, "Insuffisant.", "C’est hors agglomération."], ["art. 40.7"]),
Q("m8-3", "m8c2", "Une personne avec un chien d’aveugle s’approche du bord.", ["Je ralentis et m’arrête si nécessaire", "Je passe vite avant qu’elle traverse", "Je klaxonne"], 0, "Prudence accrue envers les personnes aveugles.", [None, "Dangereux.", "Le klaxon peut la désorienter."], ["art. 40.2"]),
Q("m8-4", "m8c2", "Un surveillant scolaire lève un panneau C3 devant toi.", ["Je m’arrête", "Je passe si aucun enfant ne traverse encore", "Je contourne le groupe"], 0, "Tu obéis au surveillant habilité.", [None, "Le signal t’impose l’arrêt.", "Interdit de couper un groupe."], ["art. 40bis", "AR 2005, 3e degré, 29°"], src=("AR1975", "AR2005"), g=1),
Q("m8-5", "m8c3", "Un enfant de 8 ans roule à vélo sur le trottoir.", ["C’est permis", "C’est interdit", "C’est permis seulement hors agglomération"], 0, "Les enfants de moins de 10 ans peuvent toujours rouler sur le trottoir.", [None, "Le code l’autorise.", "Aussi en agglomération."], ["art. 9.1.2"], lvl=2),
Q("m8-6", "m8c3", "Deux cyclistes roulent de front en ville.", ["C’est permis, sauf si le croisement devient impossible", "C’est toujours interdit", "C’est permis seulement sur une piste cyclable"], 0, "Le code autorise deux de front.", [None, "Le code l’autorise.", "Aussi sur la chaussée."], ["art. 43.2"], lvl=2),
Q("m8-7", "m8c3", "Hors agglomération, écart minimum pour dépasser un cycliste ?", ["1,5 m", "1 m", "2 m"], 0, "1,5 m hors agglomération.", [None, "C’est en agglomération.", "Le minimum est 1,5 m."], ["art. 40ter"]),
Q("m8-8", "m8c4", "De jour, par beau temps, une moto doit-elle rouler feu de croisement allumé ?", ["Oui", "Non", "Seulement sur autoroute"], 0, "Les deux-roues motorisés utilisent en permanence le feu de croisement.", [None, "Obligatoire.", "Partout."], ["art. 30bis"], lvl=2),
Q("m8-9", "m8c5", "Un bus en agglomération met son clignotant pour quitter l’arrêt. Tu arrives derrière.", ["Je ralentis et le laisse partir", "Je le dépasse vite", "Je klaxonne"], 0, "En agglomération, tu dois le laisser repartir.", [None, "Contraire à l’art. 39.", "Inutile."], ["art. 39"]),
Q("m8-10", "m8c5", "Un tram est à l’arrêt, sans refuge. Des voyageurs descendent sur la chaussée.", ["Je m’arrête et les laisse passer", "Je passe lentement", "Je dépasse par la gauche"], 0, "Sans refuge, tu t’arrêtes.", [None, "Il faut s’arrêter.", "Interdit et dangereux."], ["art. 40.3.2", "AR 2005, 3e degré, 25°"], src=("AR1975", "AR2005"), g=1),
Q("m8-11", "m8c6", "Une procession traverse la route.", ["Je l’attends, je ne la coupe pas", "Je passe entre deux groupes", "Je klaxonne"], 0, "Couper un cortège est interdit.", [None, "Interdit.", "Inutile."], ["art. 41"]),
Q("m8-12", "m8c6", "Un tracteur roule la nuit avec ses feux orange clignotants. Est-ce normal ?", ["Oui, c’est même obligatoire la nuit", "Non, ils sont réservés aux dépanneuses", "Seulement s’il est en panne"], 0, "Le code les impose aux tracteurs agricoles de nuit.", [None, "Ils sont aussi prévus pour les tracteurs.", "Sans rapport avec une panne."], ["art. 32.2"], lvl=3),
]

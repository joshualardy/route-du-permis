from lib import *

MODULE = {"id": "m10", "n": 10, "name": "Sécurité du véhicule et documents", "sub": "Ceinture, enfants, éclairage, chargement, documents, équipement."}
POL = ("POLEQ",)

CH = [
chapter("m10c1", "Ceinture, enfants, airbags et casque", [
 S("rule", L("Conducteur et passagers portent la ceinture à toutes les places qui en sont équipées.", "Un enfant de moins de 18 ans qui mesure moins de 1,35 m voyage dans un dispositif de retenue adapté.", "Pas d’enfant de moins de 3 ans sur une place sans ceinture. À l’avant, sur une place sans ceinture, aucun enfant de moins de 1,35 m.", "Jamais un siège enfant dos à la route sur une place protégée par un airbag frontal actif.", refs=("art. 35.1.1",)),
   p("Des exceptions existent : marche arrière, chauffeur de taxi avec client, certaines missions de véhicules prioritaires, dérogation médicale (à présenter sur demande).", "art. 35.2")),
 S("how", p("Les sièges enfants doivent respecter les normes applicables. Utiliser un dispositif non conforme est une infraction du 3e degré.", "art. 85.3", "AR 2005, 3e degré, 49°"),
   p("Le casque est obligatoire pour les motards, les conducteurs de cyclomoteurs et de speed pedelecs, et les utilisateurs d’engins motorisés de plus de 20 km/h.", "art. 36")),
 S("sanc", p("Ne pas boucler sa ceinture : 2e degré. Enfant de moins de 1,35 m sans dispositif adapté : 3e degré, faute grave.", "AR 2005, 2e degré", "AR 2005, 3e degré, 20°/1")),
 S("recap", L("Ceinture partout, pour tous.", "Moins de 1,35 m : siège adapté.", "Dos à la route : jamais devant un airbag actif.")),
]),
chapter("m10c2", "Éclairage, visibilité et signaux", [
 S("rule", p("Entre la tombée et le lever du jour, ou quand la visibilité descend sous environ 200 m, tu allumes les feux de croisement ou de route.", "art. 30"),
   TB(["Tu remplaces les feux de route par les feux de croisement…"], ["à l’approche d’un usager qui vient en face"], ["si quelqu’un te signale par des appels de phares qu’il est ébloui"], ["à l’approche d’un tram, d’un train ou d’un bateau qui longe la route"], ["quand tu suis un véhicule à moins de 50 m, sauf pour le dépasser"], ["quand la route est assez éclairée pour voir à environ 100 m"], refs=("art. 30.1",)),
   p("Les feux de brouillard avant : seulement par brouillard, neige ou forte pluie. Les feux de brouillard arrière : seulement par brouillard ou neige quand la visibilité tombe sous environ 100 m, ou par forte pluie.", "art. 30.1")),
 S("how", p("Feux de détresse : pour un véhicule immobilisé, pour signaler un accident imminent, et dans quelques cas prévus.", "art. 32bis"),
   p("Klaxon : bref, pour éviter un accident, et hors agglomération pour annoncer un dépassement. La nuit, appels de phares à la place, sauf danger imminent.", "art. 33"),
   p("Rétroviseurs : réglés pour surveiller l’arrière et la gauche depuis ton siège.", "art. 34"),
   p("Interdit d’utiliser d’autres feux que ceux prévus par la réglementation.", "art. 29")),
 S("sanc", p("Ne pas allumer les feux obligatoires la nuit ou par visibilité réduite : 3e degré. Ne pas passer en feux de croisement quand il le faut : 2e degré.", "AR 2005, 3e degré, 19°", "AR 2005, 2e degré")),
 S("recap", L("Nuit ou visibilité sous 200 m : feux allumés.", "Brouillard arrière : visibilité sous 100 m.", "Feux de route coupés face à un usager et derrière un véhicule à moins de 50 m.")),
]),
chapter("m10c3", "Passagers, chargement et remorquage", [
 S("rule", L("Le chargement ne doit pas gêner la visibilité, risquer de tomber ni compromettre la stabilité.", "Un chargement qui dépasse de plus d’1 m à l’arrière est signalé par un panneau rouge et blanc de 50 cm.", "Pas de passagers en surnombre ni sur la carrosserie extérieure.", "On ne remorque qu’un seul véhicule. Si l’attache dépasse 3 m, elle doit être signalée.", refs=("art. 44", "art. 45", "art. 46", "art. 47", "art. 49")),
   p("Le système d’arrimage doit résister aux accélérations prévues et être en bon état. Le non-respect est une infraction du 3e degré.", "art. 45bis", "AR 2005, 3e degré, 47°")),
 S("recap", L("Chargement : bien arrimé, sans gêner la vue.", "Plus d’1 m de dépassement arrière : panneau rouge et blanc.")),
]),
chapter("m10c4", "Documents et équipement obligatoires", [
 S("rule", TB(["Document à avoir à bord", "Précision"], ["Permis de conduire de la bonne catégorie", "L’original"], ["Certificat d’immatriculation", "Le volet « véhicule » reste dans la voiture, le volet « maison » chez toi"], ["Certificat d’assurance", "En cours de validité"], ["Certificat de contrôle technique", "Si le véhicule y est soumis, valide"], refs=("Police.be, documents de bord",)),
   p("Ce sont les originaux qui sont exigés lors d’un contrôle : une copie ne suffit pas. À défaut, un procès-verbal peut être dressé et le véhicule immobilisé jusqu’à présentation des documents.", "Police.be, documents de bord"),
   p("Toute personne de plus de 15 ans doit pouvoir présenter sa carte d’identité.", "Police.be, documents de bord")),
 S("must", TB(["Équipement", "Précision"], ["Triangle de danger", "30 m sur route, 100 m sur autoroute"], ["Extincteur", "À portée du conducteur, fixé dans l’habitacle, non périmé, scellé intact"], ["Trousse de premiers secours", "Complète"], ["Gilet de sécurité", "À porter en cas de panne ou d’accident le long d’une autoroute ou d’une route pour automobiles"], refs=("Police.be, accessoires obligatoires", "art. 51")),
   note("Le constat européen d’accident n’est pas contrôlé, mais il est indispensable pour un règlement à l’amiable. Garde-le dans la voiture.", "conseil")),
 S("recap", L("Originaux : permis, immatriculation, assurance, contrôle technique.", "Triangle, extincteur à portée de main, trousse, gilet.")),
]),
]

QS = [
Q("m10-1", "m10c1", "Un enfant de 9 ans mesure 1,30 m.", ["Il voyage dans un dispositif de retenue adapté", "La ceinture seule suffit", "Il peut s’asseoir devant sans siège"], 0, "Moins de 18 ans et moins de 1,35 m : dispositif adapté.", [None, "Insuffisant sous 1,35 m.", "Interdit."], ["art. 35.1.1", "AR 2005, 3e degré, 20°/1"], src=("AR1975", "AR2005"), g=1),
Q("m10-2", "m10c1", "Peux-tu installer un siège bébé dos à la route à l’avant, airbag passager actif ?", ["Non", "Oui", "Oui, pour un trajet court"], 0, "Interdit sur une place protégée par un airbag frontal actif.", [None, "Danger grave en cas de déclenchement.", "Aucune exception."], ["art. 35.1.1"], lvl=2),
Q("m10-3", "m10c1", "Tu fais une marche arrière pour te garer. La ceinture est-elle obligatoire ?", ["Non, c’est une exception prévue", "Oui", "Seulement de nuit"], 0, "La marche arrière fait partie des exceptions.", [None, "Le code prévoit l’exception.", "Sans fondement."], ["art. 35.2.1"], lvl=3),
Q("m10-4", "m10c2", "Quand dois-tu allumer tes feux, même de jour ?", ["Quand la visibilité descend sous environ 200 m", "Jamais de jour", "Seulement sous un tunnel"], 0, "L’art. 30 l’impose quand la visibilité tombe sous environ 200 m.", [None, "Obligatoire par mauvaise visibilité.", "Pas seulement."], ["art. 30"], lvl=2),
Q("m10-5", "m10c2", "Tu suis une voiture à 40 m de nuit sur une route non éclairée.", ["Je suis en feux de croisement", "Je garde les feux de route", "J’éteins mes feux"], 0, "Derrière un véhicule à moins de 50 m : feux de croisement.", [None, "Tu l’éblouirais par ses rétroviseurs.", "Dangereux et interdit."], ["art. 30.1"], lvl=2),
Q("m10-6", "m10c2", "Peux-tu allumer les feux de brouillard avant par simple pluie fine ?", ["Non : brouillard, neige ou forte pluie seulement", "Oui, toujours", "Oui, la nuit"], 0, "Réservés au brouillard, à la neige ou à la forte pluie.", [None, "Leur usage est limité.", "La nuit ne suffit pas."], ["art. 30.1"], lvl=3),
Q("m10-7", "m10c3", "Ton chargement dépasse de 1,5 m à l’arrière.", ["Je le signale par un panneau rouge et blanc", "Rien à faire", "J’allume les feux de détresse"], 0, "Au-delà d’1 m, panneau rouge et blanc de 50 cm.", [None, "Signalisation obligatoire.", "Ce n’est pas leur rôle."], ["art. 47"], lvl=2),
Q("m10-8", "m10c4", "Lors d’un contrôle, une photocopie de ton certificat d’assurance suffit-elle ?", ["Non, il faut l’original", "Oui", "Oui, une photo sur le GSM"], 0, "Les originaux sont exigés.", [None, "Une copie ne suffit pas.", "Une photo non plus."], ["Police.be, documents de bord"], src=("POLDOC",), lvl=2),
Q("m10-9", "m10c4", "Où doit se trouver l’extincteur ?", ["À portée du conducteur, fixé dans l’habitacle", "Dans le coffre", "Peu importe"], 0, "Il doit pouvoir être utilisé rapidement, donc pas dans le coffre.", [None, "Trop loin.", "La police précise l’emplacement."], ["Police.be, accessoires obligatoires"], src=("POLEQ",), lvl=2),
Q("m10-10", "m10c4", "Quel volet du certificat d’immatriculation reste dans la voiture ?", ["Le volet « véhicule »", "Le volet « maison »", "Les deux"], 0, "Le volet « maison » reste chez toi.", [None, "Il se garde à la maison.", "Un seul volet."], ["Police.be, documents de bord"], src=("POLDOC",), lvl=3),
]

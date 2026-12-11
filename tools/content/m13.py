from lib import *

MODULE = {"id": "m13", "n": 13, "name": "Conduite défensive et environnement", "sub": "Anticiper, adhérence, nuit et météo, conduite économe."}

CH = [
chapter("m13c1", "Anticiper et lire la circulation", [
 S("rule", p("Le code te demande d’adapter ta vitesse et de pouvoir t’arrêter devant tout obstacle prévisible. La conduite défensive consiste à prévoir ces obstacles.", "art. 10.1")),
 S("how", note("Regarde loin devant, pas seulement le pare-chocs du véhicule qui te précède.", "conseil"), note("Repère les indices : ballon, portière qui s’ouvre, piéton qui regarde son téléphone, feu vert depuis longtemps, clignotant oublié.", "conseil"), note("Garde une porte de sortie : un espace libre à côté ou devant toi pour éviter un danger.", "conseil"), note("Fais-toi voir : clignotant à temps, feux allumés par mauvaise visibilité, position claire sur la chaussée.", "conseil")),
 S("recap", L("Prévoir plutôt que réagir.", "Toujours une marge.")),
]),
chapter("m13c2", "Adhérence, aquaplanage et freinage", [
 S("how", note("L’adhérence baisse sur route mouillée, sur les feuilles mortes, les marquages, les plaques d’égout, et surtout sur la neige et le verglas.", "conseil"),
   note("Aquaplanage : une couche d’eau se forme sous les pneus et la voiture ne répond plus. Ne freine pas brusquement : lâche l’accélérateur, tiens le volant droit, laisse la voiture ralentir.", "conseil"),
   note("Freinage d’urgence : appuie fort et sans relâcher, l’ABS empêche le blocage des roues et te laisse diriger.", "conseil"),
   p("Rappel légal : ta vitesse doit tenir compte de l’état de la route et des conditions météo.", "art. 10.1")),
 S("recap", L("Route mouillée : vitesse et distances adaptées.", "Aquaplanage : pas de coup de frein.")),
]),
chapter("m13c3", "Nuit, pluie, neige et brouillard", [
 S("rule", p("Feux allumés entre la tombée et le lever du jour, et quand la visibilité descend sous environ 200 m. Feux de brouillard arrière seulement sous environ 100 m de visibilité par brouillard ou neige, ou par forte pluie.", "art. 30"),
   p("La nuit, sauf danger imminent, tu remplaces le klaxon par de brefs appels de phares.", "art. 33.3")),
 S("how", note("La nuit, tu vois moins loin que tu ne crois : roule de façon à pouvoir t’arrêter dans la zone éclairée par tes phares.", "conseil"), note("Par brouillard, augmente fortement les distances et éteins les feux de brouillard arrière dès que la visibilité remonte : ils éblouissent.", "conseil")),
 S("recap", L("Visibilité sous 200 m : feux. Sous 100 m : brouillard arrière.")),
]),
chapter("m13c4", "Conduite économe et environnement", [
 S("rule", p("Faire tourner le moteur à vide de façon répétée est interdit, et on ne laisse pas tourner le moteur au point mort sans nécessité.", "art. 8.6"),
   p("Les zones de basses émissions sont signalées par F117 et finissent au F118. Les véhicules trop polluants n’y sont pas admis, selon les règles de chaque Région.", "art. 71.2"),
   SG("F117", "F118")),
 S("how", note("Démarre en douceur, passe vite le rapport supérieur, anticipe pour freiner moins.", "conseil"), note("Pneus bien gonflés, coffre de toit retiré quand il ne sert pas.", "conseil"), note("Coupe le moteur lors d’un arrêt prolongé.", "conseil")),
 S("recap", L("Moteur au ralenti inutile : interdit.", "Zone de basses émissions : F117.")),
]),
]

QS = [
Q("m13-1", "m13c2", "Ta voiture part en aquaplanage.", ["Je lâche l’accélérateur et tiens le volant droit", "Je freine fort", "Je braque vivement"], 0, "Laisser la voiture ralentir pour que les pneus retrouvent la route.", [None, "Le freinage brutal aggrave la perte de contrôle.", "Dangereux quand l’adhérence revient."], [], src=(), status="conseil"),
Q("m13-2", "m13c3", "Quand peux-tu allumer les feux de brouillard arrière ?", ["Visibilité sous environ 100 m par brouillard ou neige, ou par forte pluie", "Dès qu’il fait nuit", "Quand il pleut un peu"], 0, "Art. 30.1.", [None, "La nuit ne suffit pas.", "Une pluie légère ne suffit pas."], ["art. 30.1"]),
Q("m13-3", "m13c4", "Peux-tu laisser tourner ton moteur à l’arrêt pendant 10 minutes pour chauffer la voiture ?", ["Non, sans nécessité c’est interdit", "Oui", "Oui, l’hiver"], 0, "Laisser tourner le moteur au point mort sans nécessité est interdit.", [None, "L’art. 8.6 l’interdit.", "Pas d’exception saisonnière."], ["art. 8.6"], lvl=2),
Q("m13-4", "m13c4", "Que signifie ce panneau ?", ["Début de zone de basses émissions", "Zone de livraison", "Zone verte de stationnement"], 0, "F117 : zone de basses émissions.", [None, "Sans rapport.", "Sans rapport."], ["art. 71.2"], typ="sign", sign="F117"),
Q("m13-5", "m13c1", "En ville, une portière s’entrouvre sur une voiture garée devant toi.", ["Je ralentis et m’écarte si possible", "Je klaxonne et garde ma vitesse", "J’accélère pour passer"], 0, "Anticipe : quelqu’un va peut-être sortir.", [None, "Le klaxon ne suffit pas à éviter le danger.", "Dangereux."], [], src=(), status="conseil"),
]

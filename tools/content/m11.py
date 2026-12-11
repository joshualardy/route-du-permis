from lib import *

MODULE = {"id": "m11", "n": 11, "name": "Accidents et urgences", "sub": "Que faire après un accident, en cas de panne ou dans un tunnel."}

CH = [
chapter("m11c1", "Après un accident", [
 S("rule", p("Tout usager impliqué dans un accident prend les mesures nécessaires pour la sécurité de la circulation.", "art. 52"),
   p("Dégâts matériels seulement : tu restes sur place et tu échanges ton identité avec les autres personnes impliquées. Si quelqu’un est blessé : tu portes secours aux blessés et tu restes sur place. Si aucun agent qualifié n’a pu être joint, tu déclares l’accident dans les 24 heures.", "art. 52")),
 S("how", L("Sécurise : feux de détresse, gilet, triangle.", "Alerte : appelle le 112, numéro d’urgence européen, en indiquant le lieu exact, le nombre de blessés et leur état.", "Secours : ne déplace pas un blessé, sauf danger immédiat (incendie, risque de suraccident). Parle-lui, couvre-le, surveille sa respiration.", refs=("art. 51", "art. 52")),
   note("Ces gestes de premiers secours sont des conseils. Une formation aux premiers secours les rend beaucoup plus efficaces.", "conseil"),
   note("Le constat européen d’accident permet de régler les dégâts à l’amiable avec l’assurance. Remplis-le sur place, signé par les deux conducteurs.", "conseil")),
 S("sanc", p("Le délit de fuite (quitter les lieux pour échapper aux constatations) est puni d’une amende de 1 600 à 16 000 € sans blessé, de 3 200 à 40 000 € et d’une déchéance du droit de conduire s’il y a des blessés. Le permis peut être retiré immédiatement.", "loi du 16 mars 1968, art. 33", "loi du 16 mars 1968, art. 55")),
 S("recap", L("Sécuriser, alerter (112), secourir.", "Rester sur place, échanger son identité.", "Fuir : délit de fuite, sanctions lourdes.")),
]),
chapter("m11c2", "Panne et chargement tombé", [
 S("rule", p("Un véhicule en panne, accidenté ou qui a perdu son chargement est rangé comme un véhicule à l’arrêt et signalé par un triangle de danger : au moins 30 m sur une route ordinaire, au moins 100 m sur autoroute.", "art. 51"),
   p("Sur autoroute, tu portes le gilet de sécurité quand tu sors du véhicule immobilisé. La police indique la même obligation le long d’une route pour automobiles.", "art. 51.4", "Police.be, accessoires obligatoires"),
   p("Les feux de détresse signalent le véhicule immobilisé. La nuit, les feux de position aussi.", "art. 32bis", "art. 31")),
 S("how", note("Sur autoroute : sors côté droit, fais passer tout le monde derrière la glissière, et appelle les secours ou le dépannage depuis là.", "conseil")),
 S("recap", L("Triangle : 30 m, ou 100 m sur autoroute.", "Gilet sur autoroute.", "Passagers derrière la glissière.")),
]),
chapter("m11c3", "Dans un tunnel", [
 S("rule", p("Arrêt et stationnement sont interdits sur la chaussée dans les tunnels.", "art. 24"),
   p("Les issues de secours sont signalées par F52, et leur direction et leur distance par F52bis. Les extincteurs et téléphones d’urgence ont leurs propres signaux (F56, F62).", "art. 71.2"),
   SG("F8", "F52", "F52bis", "F56", "F62")),
 S("how", note("En cas d’incendie ou de fumée : arrête-toi sur le côté, moteur coupé et clé sur le contact, puis gagne à pied l’issue de secours la plus proche. Ne fais jamais demi-tour en voiture dans un tunnel.", "conseil")),
 S("recap", L("Tunnel : jamais d’arrêt volontaire.", "Issue de secours : F52.")),
]),
]

QS = [
Q("m11-1", "m11c1", "Accrochage sans blessé avec une autre voiture.", ["Je reste sur place et j’échange mon identité avec l’autre conducteur", "Je repars, ce n’est rien", "Je laisse mon numéro sous l’essuie-glace et je pars"], 0, "Il faut rester sur place et échanger son identité.", [None, "C’est un délit de fuite si tu pars pour échapper aux constatations.", "Insuffisant si l’autre conducteur est présent."], ["art. 52"]),
Q("m11-2", "m11c1", "Un accident fait un blessé. Que dois-tu faire ?", ["Porter secours et rester sur place", "Déplacer le blessé dans ma voiture", "Partir chercher de l’aide sans prévenir"], 0, "Porter secours et rester sur place.", [None, "On ne déplace pas un blessé sauf danger immédiat.", "Tu dois rester."], ["art. 52"]),
Q("m11-3", "m11c1", "Quel numéro appeler pour une urgence en Belgique ?", ["112", "17", "911"], 0, "Le 112 est le numéro d’urgence européen.", [None, "C’est un numéro français.", "C’est le numéro américain."], [], src=(), status="conseil"),
Q("m11-4", "m11c1", "Tu quittes les lieux d’un accident pour éviter les constatations. Cela s’appelle…", ["Un délit de fuite", "Une infraction du 1er degré", "Un simple oubli"], 0, "C’est un délit de fuite, sévèrement puni.", [None, "C’est bien plus grave.", "La loi le punit lourdement."], ["loi du 16 mars 1968, art. 33"], src=("LOI1968",), lvl=2),
Q("m11-5", "m11c2", "Ton chargement tombe sur la chaussée.", ["Je signale l’obstacle avec le triangle", "Je repars, quelqu’un le ramassera", "J’allume seulement mes phares"], 0, "Un chargement tombé se signale comme un véhicule en panne.", [None, "C’est un danger pour les autres.", "Insuffisant."], ["art. 51"], lvl=2),
Q("m11-6", "m11c3", "Peux-tu t’arrêter dans un tunnel pour attendre quelqu’un ?", ["Non", "Oui, sur la droite", "Oui, feux de détresse allumés"], 0, "Arrêt et stationnement sont interdits dans les tunnels.", [None, "Interdit.", "Interdit."], ["art. 24"]),
Q("m11-7", "m11c3", "Que signifie ce panneau ?", ["Issue de secours dans un tunnel", "Sortie d’autoroute", "Zone piétonne"], 0, "F52 : issue de secours.", [None, "Sans rapport.", "La zone piétonne est le F103."], ["art. 71.2"], typ="sign", sign="F52"),
]

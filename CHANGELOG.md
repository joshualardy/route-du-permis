# Historique

## 3.4.0 (2026-12-11) : Régions, schémas, panneaux

- Vitesses des trois Régions dans le cours (Bruxelles, Wallonie, Flandre) avec un tableau comparatif, les limites par type de véhicule et un moyen de retenir. Douze nouvelles questions sur les vitesses régionales, posées quelle que soit ta Région.
- Schémas dessinés dans les cours : zones de stationnement interdites, dépassement d’un cycliste, sommet de côte, distance d’arrêt, lignes au sol, couloir de secours.
- Cinq questions sur schéma : voiture bien stationnée, lignes continue, discontinue et mixte, dépassement avant un sommet de côte.
- Panneau A21 redessiné avec le passage pour piétons.

## 3.3.0 (2026-12-11) : lot D

- Rappels de révision : notification quotidienne à l’heure choisie si l’objectif du jour n’est pas atteint (tâche planifiée Cloudflare, Web Push chiffré, abonnements dans Supabase avec RLS).
- Sur iPhone : uniquement dans l’application installée (iOS 16.4 ou plus récent).

## 3.2.0 (2026-12-11) : lot C

- Modules 8 à 13 rédigés : usagers vulnérables, alcool et drogues, véhicule et documents, accidents, infractions et sanctions, conduite défensive. Plus aucun chapitre provisoire : 65 chapitres.
- Sanctions d’après la loi du 16 mars 1968 (amendes par degré, alcool, drogues, délit de fuite, retrait immédiat, déchéance, récidive).
- Équipement et documents obligatoires d’après la police fédérale ; la question sur l’équipement est réactivée.
- Explication des mauvaises réponses ajoutée aux 80 questions d’origine : toutes les questions en ont une.
- 519 questions, dont 508 vérifiées, 10 conseils hors examen, 1 en attente (insertion sur autoroute).
- Examen blanc : quotas par module étendus aux 13 modules.
- Correctifs : plus de rechargement automatique à la première ouverture ; mise en page de l’écran de résultats.

## 3.1.0 (2026-12-11) : lot B

- Modules 4 (Vitesse), 5 (Position et manœuvres), 6 (Arrêt et stationnement) et 7 (Autoroutes et routes particulières) rédigés en entier : 18 chapitres sourcés.
- Vitesses par Région d’après l’art. 11 (dont 70 km/h sur chaussée à voie centrale en Wallonie, 90 km/h sur C43 en Flandre).
- Liste complète des interdictions d’arrêt et de stationnement (art. 24 et 25), zone bleue, stationnement payant, alterné, durées maximales.
- Couloir de secours (art. 9.8), bande d’arrêt d’urgence (art. 9.7), passages à niveau (art. 20), panne (art. 51 : triangle, gilet sur autoroute).
- 61 nouvelles questions vérifiées. La question du gilet sur autoroute est réactivée (art. 51.4).

## 3.0.0 (2026-12-11) : lot A

Contenu
- Nouvelle structure : 13 modules. Modules 1 (Fondamentaux), 2 (Signalisation) et 3 (Priorités) rédigés en entier : 23 chapitres structurés (objectifs, définitions, règle, exceptions, cas concrets, pièges, sanctions, récapitulatif), chaque paragraphe sourcé.
- Catalogue des 190 panneaux officiels (séries A à F, art. 66 à 71), dessinés en vectoriel. Dessins simplifiés, formes et couleurs conformes au texte.
- 408 questions dont 400 vérifiées : 80 écrites à la main pour les modules 1 à 3 (dont 12 schémas de carrefours vus du dessus), 250 questions de panneaux générées depuis le catalogue officiel, et les 80 questions précédentes reclassées.
- Explication de chaque mauvaise réponse, en plus de la bonne.
- Degrés d’infraction vérifiés sur la liste complète de l’AR du 30 septembre 2005 (refuser d’obéir à un agent : 3e degré ; ignorer ses gestes d’arrêt : 4e degré).
- Modules 4 à 13 : version courte provisoire, réécriture complète dans les lots B et C.

Application
- Onglets : Parcours, Cours, Progrès, Réglages.
- Bibliothèque des cours, sommaire par leçon, recherche (règles, définitions, panneaux).
- Répétition espacée : une question n’est maîtrisée qu’après 3 bonnes réponses espacées dans le temps.
- Types d’erreur : ponctuelle, récurrente, notion mal comprise.
- Tableau de bord : maîtrise, théorie lue, objectifs du jour et de la semaine, chapitres par statut, erreurs, statistiques, badges.
- Test de niveau (30 questions) accessible dès le début. Défi du jour. Séance de révision recommandée.
- Examen blanc équilibré par module, avec chapitres à revoir et correction complète.
- Réglages : Région de référence, objectif quotidien.

## 2.0.0 (2026-12-11)

Passage du prototype dans Claude à une application installable. Phase 2, étapes 2 et 3 du plan d'audit.

Contenu
- Règles vérifiées sur le texte consolidé de l'arrêté royal du 1er décembre 1975 et sur l'arrêté royal du 30 septembre 2005 (degrés). Chaque question cite son article.
- GSM tenu en main : passé en faute grave (3e degré, AR 2005).
- « Rue cyclable » remplacé par « zone cyclable (F111) », terme du texte en vigueur (art. 22novies).
- Zone bleue : ajout des horaires (jours ouvrables, 9 h à 18 h).
- Bande d'arrêt d'urgence, véhicules prioritaires, C35, circulation en files : formulation alignée sur le texte.
- 4 questions marquées « conseil » (hors examen), 4 désactivées en attente de vérification (insertion sur autoroute, zone avancée cyclistes, équipement obligatoire, gilet).

Technique
- Contenu, configuration et code séparés. Identifiants de questions fixes.
- Progression dans IndexedDB (stockage persistant), export et import, fusion sans perte.
- Synchronisation Supabase optionnelle (RLS).
- PWA : manifeste, icônes, écrans de démarrage iOS, service worker, polices locales, bandeau de mise à jour.
- En-têtes de sécurité, page 404.

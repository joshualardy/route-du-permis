# Historique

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

# Route du permis

Application installable (PWA) de révision du permis de conduire théorique belge, catégorie B.
Site statique, sans étape de compilation. Fonctionne hors connexion. Synchronisation optionnelle via Supabase.

## Structure

| Dossier ou fichier | Rôle |
| --- | --- |
| `content/course.json` | 13 modules, 65 chapitres : chaque bloc porte ses références |
| `content/questions.json` | Questions : identifiant fixe, chapitre, type, références, sources, statut, date de vérification |
| `content/signs.json` | Catalogue des 190 panneaux (art. 66 à 71) |
| `tools/content/m1.py` à `m13.py` | Source des cours et des questions ; `python3 tools/build_v3.py` régénère `content/` |
| `content/sources.json` | Textes officiels consultés |
| `config/exam.json` | Barème de l'examen (Bruxelles) |
| `config/regions.json` | Vitesses par Région |
| `js/` | Logique : `app.js` (écrans), `store.js` (IndexedDB), `progress.js` (fusion), `sync.js` (Supabase), `config.js` (clés publiques) |
| `sw.js`, `manifest.webmanifest`, `assets/` | Installation, hors connexion, icônes, écrans de démarrage, polices |
| `_headers` | En-têtes de sécurité (Cloudflare Pages) |
| `supabase/001_progress.sql`, `002_push.sql` | Tables de progression et d’abonnements, règles RLS |
| `worker/` | Tâche planifiée des rappels (Cloudflare) |
| `tools/` | Scripts de génération (contenu, images, version) |

## Statuts du contenu

- `verifie` : règle confirmée dans le texte officiel. Seules ces questions vont à l'examen blanc.
- `conseil` : recommandation de sécurité, présente dans les défis, jamais à l'examen.
- `a_verifier` : désactivée tant que la règle n'est pas confirmée.

Ne jamais changer l'identifiant d'une question existante : la progression y est liée.

## Publier une mise à jour

1. Modifier les fichiers.
2. `python3 tools/release.py` (change la version du cache, sinon les téléphones gardent l'ancienne).
3. Commit et push sur `main`. Cloudflare Pages publie automatiquement.
4. Dans l'application, un bandeau propose « Mettre à jour ».

## Revenir en arrière

Cloudflare : Workers & Pages > route-du-permis > Deployments > sur une version précédente, « Rollback ». Adresse : https://route-du-permis.joshua-lardy.workers.dev
Ou `git revert` du commit fautif, puis push.

## Rappels de révision (notifications)

- `worker/index.js` : tâche planifiée Cloudflare (chaque heure). Elle lit les abonnements (`push_subs`) et la progression, puis envoie un rappel à l’heure choisie si l’objectif du jour n’est pas atteint.
- `worker/webpush.js` : chiffrement Web Push (RFC 8291) et signature VAPID (RFC 8292), sans dépendance.
- Secrets à définir dans Cloudflare (Workers & Pages > route-du-permis > Settings > Variables and Secrets, type « Secret ») : `VAPID_PRIVATE_KEY` et `SUPABASE_SECRET_KEY` (clé secrète ou service_role de Supabase). Sans eux, la tâche ne fait rien.
- Table : `supabase/002_push.sql`.

## Ce qui ne doit jamais être dans le dépôt

La clé `service_role` ou toute clé secrète Supabase. `js/config.js` ne contient que l'URL et la clé publique.

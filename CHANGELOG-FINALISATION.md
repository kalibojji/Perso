# Finalisation : points restés ouverts après la V34

Version de l'appli : `perso-43`.

| Point ouvert | Ce qui a été fait |
|---|---|
| Médine trop lourde (2,4 Mo) | Les tomes 2 et 3 et les autres livres (980 Ko) sont sortis de la page dans `core/data/medine-tomes.json`. Ils sont chargés en arrière-plan 1,2 s après l'ouverture et gardés pour le hors-ligne. La page passe de 2,4 Mo (V25) à **1,06 Mo**. Si le fichier manque (hors ligne avant le premier chargement), « Autres livres » affiche un message et un bouton « Réessayer ». Le reste de Médine n'est pas touché. |
| Lecteur PDF d'Entretien chargé depuis un serveur externe | `pdf.js` 6.2 (version compatible avec les anciens navigateurs, licence Apache 2.0) est maintenant **local** dans `core/pdf/`. Il ne se télécharge qu'au premier import d'un PDF, puis reste en cache. Plus aucun script tiers n'est chargé par le site. |
| Une carte n'entrait dans la file commune qu'après l'ouverture de son appli | Le bouton « Rassembler mes cartes » / « Mettre à jour depuis mes applis » charge Médine, English, Deutsch, Pro et Savoir en arrière-plan, l'une après l'autre, puis met à jour l'accueil. |
| Le Quiz du jour n'était pas branché | Une erreur à une question Pro, Savoir, Finance ou Foi crée une notion « Culture générale » dans la file commune, avec la bonne réponse et son explication. Une réponse ultérieure à la même question met cette notion à jour. Les questions de vocabulaire restent gérées par leur appli. |
| Indicateurs de Deutsch différents du moteur commun | Le ✓ « acquis » de Deutsch suit maintenant la mémoire calculée par le moteur commun (au moins 7 jours). Pro et Savoir n'affichaient pas d'indicateur propre. |
| Outils de génération absents du dépôt | Nouveau dossier `outils/` : générateurs, sources des 16 pages générées, sources du moteur de révision, tests. **Les 16 pages générées sont reproduites à l'octet près** à partir de ces sources (vérifié). |

**Reste hors de portée ici :**
- la reconnaissance vocale réelle et tout test sur iPhone ;
- les sons de l'alphabet arabe, qui viennent toujours d'un dépôt public figé à une version précise (fichiers audio, aucun code exécuté).

## Fichiers créés

- `core/data/medine-tomes.json`
- `core/pdf/pdf.min.mjs`, `core/pdf/pdf.worker.min.mjs`, `core/pdf/LICENSE.txt`
- le dossier `outils/`

## Fichiers modifiés

- `medine.html`, `entretien.html`, `deutsch.html`, `quiz.html`
- `core/revision.js`, `core/revision-ui.js`, `core/accueil.js`, `core/tableau.js`, `core/garde.js`, `core/sauvegarde.js`
- `sw.js`

## Tests de la livraison finale (Chrome via Playwright, serveur local)

| Test | Résultat |
|---|---|
| Syntaxe de tous les scripts, présence de chaque fichier chargé, liste du cache hors ligne, absence de script tiers | OK |
| Exploration automatique des 26 pages (400 actions chacune) | 0 erreur, 0 débordement |
| Ouverture des 26 pages avec un stockage corrompu | 26 / 26 sans plantage |
| Export, effacement total puis restauration | 39 / 39 données et 2 / 2 photos identiques ; fichier altéré refusé |
| File commune et réapplication dans Médine | 0 écart |
| « Mes 15 minutes », atelier et évaluation de Médine, English, sport, tableau de bord, bilan, rappels | OK |
| Autres livres de Médine : chargement normal, puis fichier indisponible | Affichage correct dans les deux cas |
| « Mettre à jour depuis mes applis » | 32 notions rassemblées, aucun cadre caché laissé |
| Quiz : erreurs sur des questions de culture | 4 notions créées avec réponse et explication |
| PDF local : extraction du texte d'un PDF | OK |
| Reconstruction des 16 pages générées depuis `outils/` | Identiques à l'octet près |
| Premier affichage, V25 puis version finale (médiane, processeur ralenti ×4) | medine 724 puis 580 ms ; index 208 puis 200 ms (ce n'est pas une mesure sur iPhone) |

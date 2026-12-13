# V27 à V34 : livraison finale

Toutes les versions de la feuille de route sont réunies dans un seul dossier, à publier en une fois. Les numéros de version de l'appli passent à `perso-42`.

---

## V27 : nouvel accueil et « Mes 15 minutes »

L'accueil part maintenant de ta journée, et non plus d'un catalogue d'applis.

- **Ma journée** :
  - ce que tu as déjà fait aujourd'hui (révisions, minutes, sport, objectifs) ;
  - le choix du temps disponible : 5, 15, 30 ou 60 minutes.
- **Bouton « Mes N minutes »** :
  - **Composition :** les révisions dues passent en premier, les notions difficiles d'abord, en mélangeant les matières. Le temps restant va à la leçon suivante de la première matière cochée (ordre : arabe, anglais, allemand, CVC, savoir).
  - **Avant de lancer :** la composition s'affiche, par exemple « 24 révisions (Arabe 17, CVC 7) puis Médine · leçon guidée 9 ».
  - **Répartition réglable :** chaque matière s'active ou se désactive.
  - **Sport :** proposé seulement si une séance est prévue cette semaine, jamais imposé.
  - **Durée par carte :** elle s'ajuste au temps que tu passes réellement par carte.
- **Mes révisions** : cartes à revoir, cartes en retard, notions difficiles.
- **Mon sport** : séance prévue, forme du jour, dernières séances.
- **Ma progression** : arabe, anglais, sport, allemand, CVC.
- **Tous mes espaces** : la grille des 26 applis, repliée par défaut. Ton choix (ouverte ou fermée) est mémorisé.
- **Objectifs du jour automatiques** : les révisions faites dans la file commune comptent maintenant, au même titre que celles faites dans chaque appli.

## V28 : Médine

- **Atelier d'exercices par leçon**, avec 14 exercices notés plus une expression écrite :
  - vocalisation : choisir la bonne fin de mot, dans une phrase ;
  - traduction : remettre les mots dans l'ordre ;
  - compréhension du dialogue ;
  - écriture au clavier arabe, avec choix multiple si tu n'as pas de clavier arabe ;
  - lecture à voix haute.
- **Correction détaillée** : chaque correction rappelle la phrase exacte de la leçon et la règle concernée.
- **Rien de nouveau n'est introduit** : tous les exercices sont tirés des exemples, du dialogue et du vocabulaire de la leçon déjà validés. Rien n'est inventé, aucune notion d'une leçon suivante n'apparaît, et la bonne réponse est toujours la forme du texte d'origine.
- **Évaluation cumulative** : questions de règles, vocalisation et traduction sur toutes les leçons validées, avec renvoi à la leçon et historique des scores.
- **Révision différée des règles** : les questions d'auto-contrôle et les pièges de chaque leçon validée entrent dans la file commune (« Arabe · règles »).

## V29 : English

- **Mesure de la qualité :** les unités 16 à 45 ne sont pas plus courtes que les unités 1 à 15. Les explications ajoutées font en moyenne 275 mots pour les unités 16 à 45, contre 259 pour les unités 1 à 15. Ce que je t'avais dit plus tôt était faux.
- **Deux parcours** :
  - **Everyday** : 33 unités, vie quotidienne, voyages, conversation ;
  - **Professional** : 28 unités, chantier, CVC, sécurité, réunions, e-mails et contrats, avec accès direct aux simulations de chantier et aux entretiens.
  - L'unité suivante proposée, ici et sur l'accueil, suit le parcours choisi.
- **Compréhension orale** : tu écoutes chaque réplique du dialogue de l'unité, puis tu choisis son sens.
- **Mes erreurs fréquentes** : exercices ciblés sur les mots ratés au moins deux fois.

## V30 : sport (dans Reprise, onglet Progrès, puis Tableau de bord)

- **Conseil du jour**, calculé selon des règles fixes à partir de :
  - tes séances ;
  - ton check-in ;
  - tes douleurs notées ;
  - ta charge d'entraînement.
  
  Il est toujours accompagné de la mention « pas un avis médical ».
- **Planning de la semaine** : séances faites, séances proposées et jours de repos.
- **Bilan hebdomadaire** comparé à la semaine précédente : séances, minutes, kilomètres, charge, forme.
- **Charge et fatigue** :
  - charge d'une séance = durée × effort ressenti (méthode de l'effort perçu par séance) ;
  - rapport entre les 7 derniers jours et la moyenne des 4 dernières semaines ;
  - courbe de forme sur 7 jours.
- **Course à pied** : allure calculée automatiquement, meilleure allure sur 5 km ou plus, plus longue sortie.
- **Séance libre** : course, vélo, marche, natation, renforcement, mobilité ; historique avec suppression.

## V31 : tableau de bord transversal (Accueil, puis Progrès)

- Jours actifs, révisions, séances de sport, minutes de session et réponses justes, tous calculés sur tes données réelles.
- Révisions par semaine et par matière, sur 8 semaines.
- Sport par semaine, sur 8 semaines.
- Maîtrise par matière.

## V32 : expression orale et écrite

- **Module commun de reconnaissance vocale** (`core/oral.js`) : il compare mot à mot ce que tu dis avec la phrase attendue (sans tenir compte des voyelles en arabe) et affiche en rouge les mots non reconnus. Il dit clairement qu'il peut se tromper, et donne la marche à suivre s'il n'est pas disponible.
- **Médine** : lecture vérifiée au micro dans l'atelier, et expression écrite libre :
  - correction par l'IA, sans translittération, avec la consigne de ne s'appuyer que sur les leçons vues ;
  - sans IA, comparaison avec des phrases modèles de la leçon.
- **Deutsch** : répétition vérifiée au micro de chaque réplique des dialogues du cours.
- English avait déjà son mode écriture et son mode oral.

## V33 : intelligence et automatisations locales

- **IA sous contrôle** :
  - compteur d'appels du jour ;
  - pause automatique quand le quota gratuit est atteint (1 minute, puis plus longue si ça se répète) ;
  - message immédiat hors ligne ;
  - état affiché dans Réglages.
  
  Tout fonctionne sans IA, sauf les corrections rédigées et les conversations.
- **Bilan automatique de la semaine passée** sur l'accueil, sans IA : chiffres comparés et conseils selon des règles fixes (retard de révisions, séances manquées, notions difficiles, régularité).
- **Suggestion de durée** quand le retard dépasse 60 révisions.
- **Rappels** : un fichier de calendrier ajoute un rappel quotidien « Mes N minutes » à l'heure choisie et un bilan le dimanche soir. Une appli web ne peut pas envoyer de notifications elle-même.

## V34 : fiabilisation

- Version des données et du cache : `perso-42`.
- Batterie de tests complète, résultats ci-dessous.

## Tests de la livraison finale (Chrome via Playwright, serveur local)

| Test | Résultat |
|---|---|
| Syntaxe de tous les scripts, présence de chaque fichier chargé, liste du cache hors ligne | OK |
| Exploration automatique des 26 pages (400 actions chacune) | 0 erreur, 0 débordement |
| Ouverture des 26 pages avec un stockage corrompu | 26 / 26 sans plantage |
| Export, effacement total puis restauration | 34 / 34 données et 2 / 2 photos identiques, 0 erreur ensuite sur les 26 pages ; fichier altéré refusé |
| Révision commune et réapplication dans Médine | 0 écart |
| « Mes 15 minutes » : 5, 15 et 30 minutes, retrait d'une matière, enchaînement révisions puis leçon, objectif du jour coché automatiquement | OK |
| Médine : ateliers des 23 leçons (5 tirages chacune) | 0 exercice invalide |
| Médine : un atelier complet, l'évaluation cumulative, la correction écrite sans IA | OK |
| English : parcours Professional, compréhension orale, mes erreurs | OK |
| Sport : tableau de bord, ajout d'une course, conseil allégé quand la forme est basse | OK |
| Tableau de bord transversal, bilan de la semaine, fichier de rappels calendrier | OK |
| Comparaison orale mot à mot (arabe sans voyelles, allemand) | OK |
| Premier affichage, V25 puis version finale (médiane de 5 chargements, processeur ralenti ×4) | index 192 puis 248 ms ; medine 768 puis 844 ms ; english 436 puis 388 ms ; reprise 240 puis 268 ms. L'accueil fait plus de calculs mais reste bien sous l'objectif d'une seconde **dans ce test** (ce n'est pas une mesure sur iPhone). |

---

## Fichiers créés (depuis la V26)

- `core/accueil.js`
- `core/tableau.js`
- `core/oral.js`

## Fichiers modifiés

- `index.html`, `medine.html`, `english.html`, `reprise.html`, `deutsch.html`
- les 26 pages (chargement de `core/oral.js`)
- `core/revision.js`, `core/revision-ui.js`, `core/ia.js`, `core/garde.js`, `core/sauvegarde.js`
- `sw.js`

## Fichiers supprimés

Aucun.

## Nouvelles données (incluses dans les sauvegardes)

| Clé | Contenu |
|---|---|
| `perso.acc` | Temps choisi, répartition, heure du rappel, bilan masqué, durée moyenne par carte |
| `perso.act` | Minutes et révisions des sessions « Mes minutes », par jour |
| `perso.rev.jm` | Révisions par jour et par matière |
| `reprise.v1.libre` | Séances libres |
| Champs `atl`, `cumul` dans Médine | Résultats d'atelier et d'évaluation cumulative |
| Champ `track` dans English | Parcours choisi |
| `perso.ia.q` | Compteur IA du jour |

## Problèmes non résolus

- **Médine pèse encore 1,7 Mo.** Le découper en données chargées à la demande demande de réécrire son chargement. Je ne l'ai pas fait sans pouvoir le tester sur iPhone.
- **`pdf.js` (Entretien) vient toujours d'un serveur externe.** Ce poste de travail n'a pas d'accès réseau pour le télécharger et l'intégrer.
- **Les indicateurs propres à Pro, Savoir et Deutsch** peuvent différer légèrement de la maîtrise calculée par le moteur commun.
- **La reconnaissance vocale** n'a pas été testée réellement : Chrome sans écran n'a pas de micro, seule la comparaison des mots a été testée. Sur iPhone, elle demande que la dictée soit activée et une connexion internet.
- **Rien n'a été testé sur un vrai iPhone.**

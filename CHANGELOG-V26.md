# V26 : Perso Core et moteur de révision commun

## 1. Résumé

- **Code commun en fichiers partagés.** Le moteur de voix, la couche IA, le journal d'erreurs, la garde de sauvegarde, les confettis et les polices sont maintenant dans `core/`. Ils sont téléchargés une fois puis mis en cache. Résultat : les pages passent de 6,9 Mo à 4,7 Mo, et le code commun (370 Ko) est partagé entre toutes.
- **Textes du Coran sortis du stockage limité.** Les caches `qt1:`, `jz1:` et `fltm:` passent du localStorage (environ 5 Mo sur Safari) à IndexedDB. La migration est automatique à l'ouverture de Médine. Une clé n'est supprimée qu'après vérification de sa copie, et si IndexedDB est indisponible, rien ne bouge.
- **Moteur de révision commun** (`core/revision.js`) :
  - même algorithme FSRS que Médine et English, avec les réglages personnalisés que ces modules ont déjà calculés ;
  - identifiant unique `module:notion`, date de création, dernière révision, historique des 16 dernières réponses, nombre d'oublis, stabilité, difficulté et échéance ;
  - niveau de maîtrise calculé : nouveau, fragile, en cours, solide, maîtrisé ou difficile. Une bonne réponse ne suffit pas : il faut qu'elle tienne dans le temps ;
  - notion difficile : 3 oublis, ou 2 erreurs sur les 6 dernières réponses. Les notions difficiles passent en premier.
- **Les modules restent maîtres de leurs exercices et transmettent leurs résultats :**
  - Médine et English renvoient chaque révision ; les révisions faites dans la file commune leur sont réappliquées à la prochaine ouverture ;
  - Deutsch, Pro et Savoir renvoient leurs réponses, et leurs listes « à revoir » suivent désormais le moteur commun.
- **Accueil : carte « Révisions communes ».** Elle affiche les notions à revoir par matière, une session mélangée (arabe, anglais, allemand, CVC, savoir) avec 4 niveaux de réponse et l'échéance prévue pour chacun, la réécoute des notions en langue étrangère, et un écran « Mes notions » (maîtrise par matière, liste des notions difficiles avec leur historique).
- **Mise à jour visible :** quand une nouvelle version s'installe, un bandeau propose « Recharger ».

## 2. Fichiers créés

- `core/garde.js`, `core/base.js`, `core/ia.js`, `core/fx.js` (code auparavant copié dans chaque page) ;
- `core/revision.js`, `core/revision-ui.js` ;
- `core/polices/figtree.woff`, `scheherazadenew.woff`, `scheherazadenew-2.woff`.

## 3. Fichiers modifiés

- Les 26 pages : code commun et polices remplacés par des liens vers `core/`, plus le chargement de `revision.js`.
- `medine.html` : migration des caches du Coran, branchement au moteur commun.
- `english.html`, `pro.html`, `savoir.html`, `deutsch.html` : branchement au moteur commun.
- `index.html` : carte « Révisions communes » ; les compteurs Pro et Savoir viennent du moteur commun.
- `sw.js` : version `perso-41`, fichiers `core/` mis en cache.
- `core/sauvegarde.js` : numéro de version.

## 4. Fichiers supprimés

Aucun.

## 5 et 6. Tests et résultats (Chrome via Playwright)

| Test | Résultat |
|---|---|
| Migration des caches du Coran | 3 clés déplacées vers IndexedDB et retirées du localStorage |
| Révisions dans Médine | Échéances identiques dans Médine et dans le moteur commun |
| Pro : ouverture d'une leçon | 7 notions inscrites |
| Deutsch : 3 réponses (dont une erreur) | Historique enregistré (3, 1, 3) |
| Accueil : 19 notions dues dans 3 matières | Session de 24 cartes (les 5 erreurs reposées), compteurs à zéro ensuite, prochaines échéances affichées |
| Réapplication dans Médine | 8 révisions réappliquées, **0 écart** entre Médine et le moteur commun |
| Reconstruction des pages générées | Le générateur reproduit `deutsch.html` à l'octet près |
| Syntaxe de tous les scripts | OK |
| Exploration automatique des 26 pages (400 actions chacune) | 0 erreur, 0 débordement |
| Ouverture des 26 pages avec un stockage corrompu | 26 / 26 sans plantage |
| Export, effacement total puis restauration (33 données dont `perso.rev`, 2 photos) | 33 / 33 identiques, 0 erreur sur les 26 pages ensuite |
| Fichier altéré, ancien format, point de restauration, intégrité | Identique à la V25 |
| Premier affichage, V25 puis V26 (médiane, processeur ralenti ×4, serveur local) | index 168 puis 176 ms ; medine 624 puis 588 ms ; pro 296 puis 316 ms ; cap 284 puis 324 ms. Pas de différence nette en local : le gain de la V26 porte sur le volume à télécharger (2,2 Mo de moins), que ce test sans réseau ne mesure pas. |

## 7. Bugs corrigés

Le générateur de pages choisissait le bloc de script par sa position : il aurait écrasé le bloc des confettis à la prochaine reconstruction. Il choisit maintenant le bloc applicatif.

## 8. Problèmes non résolus

- Une notion n'apparaît dans la file commune qu'après une ouverture de son appli : c'est là que son contenu est enregistré.
- Pro, Savoir et Deutsch gardent leur propre indicateur de « boîte » (affichage interne). Il peut différer légèrement de la maîtrise calculée par le moteur commun.
- Médine : les nouvelles cartes d'un groupe démarré rejoignent la file commune à la prochaine ouverture de Médine.
- Il n'y a pas encore de culture générale hors Savoir (Quiz du jour non branché).

## 9. Risques

- Les pages dépendent maintenant de fichiers partagés. Hors ligne, ils viennent du cache du service worker. Si un fichier manquait, la page s'ouvre quand même, mais la voix ou l'IA ne marchent plus. La règle reste de toujours livrer le dossier `core/` complet.
- L'état des révisions (`perso.rev`) est inclus dans les sauvegardes et dans les points de restauration.

## 10. Mise à jour

Même procédure que la V25 (`LISEZ-MOI.txt`), avec en plus le dossier `core/` complet, polices comprises.

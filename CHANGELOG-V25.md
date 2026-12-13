# V25 : audit, sécurité, sauvegardes

## 1. Résumé des changements

- **Points de restauration automatiques** : ils sont créés sur le téléphone avant chaque mise à jour, au premier lancement et chaque jour si les données ont changé. Ils sont capturés avant que le code des applis ne s'exécute.
- **Nouveau module de sauvegarde**, dans Accueil → Réglages → « Sauvegarde et restauration » :
  - export complet au format 2, avec contrôle d'intégrité SHA-256 ;
  - photos d'Éveil de bébé incluses en option ;
  - caches exclus, PIN et clé IA jamais exportés ;
  - restauration en deux temps : aperçu (date, intégrité, effet sur le téléphone, contenu par appli), puis confirmation ;
  - point de restauration de l'état actuel avant l'écriture, puis relecture et vérification de chaque donnée ;
  - liste des points de restauration, avec consultation, restauration et export en fichier ;
  - jauge d'occupation du stockage par appli, avec alerte à 70 % ;
  - état du stockage persistant ;
  - vérification de l'intégrité (détecte les données illisibles).
- **Sécurité :** le script tiers des confettis (jsDelivr), chargé dans les 26 pages, est remplacé par une version locale. Plus aucun script tiers permanent n'a accès à la clé IA.
- Les anciens fichiers de sauvegarde restent lisibles et restaurables.
- Le bouton rapide « Sauvegarder » de l'accueil utilise le nouveau format.
- La livraison inclut aussi les V22 à V24, qui ne sont pas encore dans le dépôt : pédagogie de Médine et d'English, cours d'allemand, Pro CVC.

## 2. Fichiers créés

- `perso/core/sauvegarde.js`

## 3. Fichiers modifiés

- Les 26 pages `*.html` : bloc `garde` ajouté, confettis remplacés.
- `perso/index.html` : nouvelle section de sauvegarde et chargement de `core/sauvegarde.js`.
- `perso/sw.js` : version `perso-40` ; `core/sauvegarde.js` est mis en cache.
- Par rapport au dépôt actuel (V21), contenu modifié aussi dans `medine.html`, `english.html`, `deutsch.html` et `pro.html` (V22 à V24).

## 4. Fichiers supprimés

Aucun. Dans le dépôt, le fichier vide `download` peut être supprimé à la main.

## 5. Tests effectués et résultats (Chrome via Playwright, serveur local)

| Test | Résultat |
|---|---|
| Données réalistes générées par exploration automatique des 26 pages (32 données, 2 photos) | 0 erreur |
| Point « avant mise à jour » identique à l'état avant mise à jour | OK, sans clé secrète |
| Pas de point en double au rechargement | OK |
| Export : 32 données et 2 photos, aucune clé IA, aucun PIN, aucun cache Coran | OK |
| Effacement total (localStorage et bases), nouveau PIN, puis restauration du fichier | 32 / 32 données identiques, 2 / 2 photos, clé IA non restaurée |
| Ouverture des 26 pages après restauration | 0 erreur |
| Fichier modifié d'un caractère | Refusé (« contrôle d'intégrité ne correspond pas »), bouton Restaurer absent |
| Ancien format 1 | Lu, secrets ignorés, avertissement affiché |
| Restauration depuis un point de restauration | Aperçu correct, intégrité valide |
| Donnée corrompue (`medine-vocab-v1`) | Détectée par la vérification d'intégrité |
| Stockage saturé pendant la restauration | Pas de plantage ; 9 données écrites, 23 signalées en échec |
| IndexedDB indisponible | Restauration refusée, puis possible avec confirmation explicite |
| Confettis locaux | Affichés, puis le canevas est retiré |
| Syntaxe de tous les scripts | OK (`node --check`) |
| Exploration automatique des 26 pages après modification (400 actions par page) | 0 erreur, 0 débordement |
| Ouverture des 26 pages avec un stockage corrompu | 26 / 26 sans plantage |
| Temps de premier affichage, V24 puis V25 (médiane de 10 chargements, processeur ralenti ×4) | index 202 puis 222 ms ; deutsch 186 puis 186 ms ; medine 596 puis 524 ms (écarts dans le bruit de mesure, l'accueil charge un fichier de plus) |

**Non testé :**
- sur un vrai iPhone (feuille de partage de l'export, sélection du fichier, comportement de Safari) ;
- performances réelles sur iPhone.

## 6. Bugs corrigés

- Les photos de bébé n'étaient dans aucune sauvegarde.
- La restauration ne vérifiait rien et ne permettait aucun retour arrière.
- L'export embarquait les caches du Coran (fichier lourd).

## 7. Problèmes non résolus

- Les caches du Coran occupent toujours le localStorage : déplacement vers IndexedDB prévu en V26.
- Les duplications (1,8 Mo) et le poids de Médine restent : traités en V26.
- `pdf.js` est encore chargé depuis un CDN dans Entretien.
- Le service worker affiche toujours l'ancienne version à la première ouverture après une mise à jour.

## 8. Risques

- Un point de restauration contient une copie de tes données dans IndexedDB : il partage le sort du téléphone. Seul un fichier exporté ailleurs protège contre la perte du téléphone ou l'effacement du navigateur.
- Chaque point pèse autant que tes données (environ 75 Ko lors du test ; en usage réel, sans doute de quelques centaines de Ko à quelques Mo). Au maximum, 20 points sont gardés.

## 9. Instructions de mise à jour

Voir `LISEZ-MOI.txt`.

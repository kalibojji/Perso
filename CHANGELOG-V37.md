# Changelog V37 (perso-49) : site à plat

- Plus aucun sous-dossier : 44 fichiers à la racine, pour mettre à jour depuis l'iPhone en un seul envoi sur github.com.
- Les 6 scripts communs (garde, base, ia, revision, oral, fx) sont regroupés dans `perso.js` (41 Ko), chargé par toutes les pages.
- Les 4 modules de l'accueil (sauvegarde, revision-ui, accueil, tableau) sont intégrés dans `index.html`.
- Polices, données (`medine-tomes.json`, `recherche.json`) et pdf.js (`pdf.min.mjs`, `pdf.worker.min.mjs`, `pdfjs-LICENSE.txt`) passent à la racine.
- Le dossier `outils` (sources, générateurs, tests) n'est plus livré avec le site : il est dans `Perso-outils.zip`. `outils/assembler_perso.py` refait `perso.js` et l'accueil à partir de `outils/core/`.
- Audio : chaque son est lu par plage (requête HTTP Range), sans télécharger le pack entier. Hors ligne, le service worker découpe le son dans le pack en cache. Si le serveur ignore les plages, l'appli charge le pack entier comme avant.
- « Tout télécharger pour l'hors ligne » ne garde plus les packs en mémoire.
- Outil de voix : packs de 24 Mo au plus au lieu de 2,4 Mo, soit environ 8 fichiers au lieu de 74 pour l'ensemble, sous la limite de 25 Mo des envois sur github.com. Les fichiers vont à la racine du dépôt.
- Testé dans Chrome : lecture par plage (206), serveur sans plages (repli), hors ligne après « Tout télécharger », pages, polices, régression complète.

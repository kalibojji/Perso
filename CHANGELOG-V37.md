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

## perso-50 : téléchargement hors ligne du pack audio
- Cause probable de l'arrêt à la moitié : l'ancienne version gardait en mémoire chaque pack téléchargé (171 Mo au total), et annonçait « Tout est sur le téléphone ✓ » dès qu'un seul pack avait réussi.
- Les packs déjà en cache sont sautés : on reprend où on s'était arrêté.
- Chaque pack est retenté 3 fois en cas d'échec.
- L'écran reste allumé pendant le téléchargement (si iOS le permet).
- Réglages affiche l'état réel : « Hors ligne : X fichiers sur Y », et le bouton devient « Continuer le téléchargement (N Mo restants) ».
- Testé dans Chrome avec une coupure simulée sur un pack : 3 sur 4, puis reprise jusqu'à 4 sur 4.

## perso-51 : Lecteur audio, playlists et Coran
- Changer de fichier le fait démarrer du début, et le fichier quitté revient à zéro. Le bouton Lecture sur le fichier en cours reprend où il en était (après une fermeture de l'appli, au-delà de 3 secondes). Réglage « Reprendre chaque fichier où je l'ai laissé » pour l'ancien comportement.
- Playlists visibles sous le lecteur, avec « ▶ Lire » (lecture dans l'ordre, enchaînée) et « + Nouvelle ». Sélection multiple dans « Organiser » : ranger dans une playlist, retirer, supprimer.
- Coran : fiche « Coran : sourate… » par fichier (sourate parmi les 114, versets, récitateur parmi 28 noms en écriture arabe ou saisi à la main, rangement dans la playlist « Coran », renommage).
- « Détecter avec l'IA » : deux extraits de 25 s (début et fin, 16 kHz mono) envoyés à Gemini pour transcription. Les mots sont ensuite recherchés dans le texte du Coran (alquran.cloud, gardé sur le téléphone après le premier chargement) par trigrammes. La sourate et les versets retenus sont ceux du texte, avec le taux de correspondance. Sous 30 % de correspondance, c'est la proposition de l'IA, marquée « à vérifier ».
- Le récitateur proposé par l'IA n'est pas vérifiable : il n'est retenu que si l'IA se dit sûre, et il est marqué « à confirmer ».
- Écran verrouillé : titre avec sourate et versets, artiste = récitateur.
- Tri « Ordre du Coran ».
- Testé dans Chrome avec une IA et un texte du Coran simulés (vrais versets d'Al-Fatiha et d'Al-Ikhlas) : un extrait (112, versets 1 à 4), deux extraits (1, versets 2 à 7), transcription non retrouvée, clé Claude refusée. Pas testé avec le vrai Gemini ni avec la vraie réponse d'alquran.cloud (inaccessibles d'ici).

## perso-52 : Coran dans le Lecteur audio
- Catalogue mp3quran.net (API publique v3, sans clé) : récitateurs en arabe, recherche, choix de la lecture (riwaya), d'une sourate ou d'une plage de sourates. Ajout en lecture en ligne, ou téléchargement si le serveur l'accepte. Sourate et récitateur connus d'avance (source « catalogue »). Liste des récitateurs gardée 7 jours sur le téléphone.
- Texte et traduction : versets de la plage en écriture uthmani et traduction du sens de Hamidullah (alquran.cloud, éditions quran-uthmani et fr.hamidullah), gardés sur le téléphone après le premier chargement. Repli sur le texte simple déjà téléchargé, sans traduction, hors connexion.
- Synchronisation verset par verset :
  - automatique : énergie du son par tranches de 50 ms ; les N−1 plus longues pauses (de 0,3 s au moins) deviennent les débuts de versets, avec une option pour la basmala au début ;
  - à la main : un bouton à toucher au début de chaque verset.
- Avec la synchronisation : verset en cours surligné et gardé à l'écran, toucher un verset y va, mode « Mémoriser » qui répète chaque verset 2, 3, 5 ou 10 fois, avec une pause de 0, 3 ou 6 s, avant de passer au suivant.
- Testé dans Chrome avec un catalogue, un texte et un enregistrement simulés (basmala et 4 versets séparés par des silences, une pause courte au milieu du dernier) : débuts trouvés à 0,1 s près, mémorisation ×2 correcte, synchronisation à la main correcte. Le vrai catalogue mp3quran.net et la vraie traduction ne sont pas joignables d'ici.

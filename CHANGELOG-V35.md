# Changelog V35 (perso-44 à perso-47)

## Reprise : plan de course
- Deux plans progressifs : « Courir 30 minutes (vers 5 km) » (9 semaines, alternance course et marche, jusqu'à 30 minutes de course continue) et « 5 à 10 km » (8 semaines).
- Séance guidée : minuteur par étape, annonces vocales, vibration, écran maintenu allumé, pause, étape suivante.
- La séance terminée s'enregistre comme course libre dans le tableau de bord. Si l'effort ressenti (RPE) est de 8 ou plus, la séance est à refaire. Après 10 jours ou plus sans courir, l'appli propose de revenir d'une semaine.
- Ces plans sont écrits par moi sur le principe classique de la course alternée. Ce ne sont pas des programmes validés médicalement. L'avertissement santé est affiché.

## English : mises en situation chantier
- 8 scénarios : retard, réunion de chantier, consignation, compte rendu, appel téléphonique, accueil sécurité, réception ou passation, refus poli.
- Pour chacun : la consigne, ta réponse écrite ou dictée, une vérification des idées clés, une réponse modèle, et une correction par l'IA si une clé est configurée.

## Médine : plus de contenu
- Pour chacune des 23 leçons du tome 1 : un texte de lecture vocalisé de 3 ou 4 phrases avec sa traduction, 2 questions de compréhension, et un dialogue supplémentaire de 4 répliques.
- Ces textes sont écrits par moi à partir du vocabulaire et de la grammaire des leçons déjà vues. Ce ne sont pas des extraits du livre. Fais-les relire par ton enseignant si tu veux une validation.
- Nouveau type d'exercice dans l'Atelier : « Lecture et compréhension ».
- Correction : les choix de réponse en double sont supprimés dans les exercices de compréhension.

## Contrôle complet (« check tout »)
- Vocabulaire des textes arabes comparé, leçon par leçon, aux mots des leçons déjà vues. Deux écarts corrigés : leçon 19 (nombre avec un nom féminin, qui n'est vu qu'en leçon 20) et leçon 13 (« النساء », pas encore vu).
- Plan 5 km : il s'arrêtait à 25 minutes. Il finit maintenant à 30 minutes, et son nom dit ce qu'il donne vraiment.
- Vérifiés : syntaxe de tous les scripts, liens locaux, liste du cache hors ligne, absence de clé API, génération des 16 pages à l'identique, fichiers du dépôt actuel tous présents.

## perso-45 : menu « Changer d'appli »
- English et Médine : le menu n'avait aucune limite de hauteur ni aucun défilement. Sur iPhone, la fin de la liste sortait de l'écran.
- Toutes les pages : la hauteur du menu suit maintenant la hauteur visible réelle (barres de Safari comprises), la page derrière ne défile plus pendant que le menu est ouvert, et le menu se referme quand on revient en arrière.
- Testé sur un écran de 390 × 664 dans Chrome, page par page : le menu tient dans l'écran et défile jusqu'au bouton Fermer. Le test n'a pas été fait sur un vrai iPhone.

## perso-46 : Lecteur audio
- Nouvelle page `lecteur.html`, présente dans l'accueil et dans le menu « Changer d'appli » de toutes les pages.
- Import de vidéos ou de fichiers audio (Photothèque, Fichiers). Seul le son est lu, avec les commandes de l'écran verrouillé (lecture, pause, −15 s, +30 s, précédent, suivant).
- Position mémorisée par fichier, vitesse de 0,75× à 2×, arrêt automatique (15 min, 30 min, 1 h, fin du morceau), enchaînement.
- « Garder l'audio seul » : remplace une vidéo de 15 minutes au plus par un fichier audio WAV mono 22 kHz, au cas où iOS couperait le son d'une vidéo au verrouillage. Le fichier audio peut être plus lourd que la vidéo.
- Liens : un lien direct vers un fichier (.mp3, .m4a, .mp4…) est lu en ligne. Pour un lien TikTok ou YouTube, la page explique la marche à suivre : le site ne peut pas récupérer le son à partir d'un lien sans serveur.
- Les fichiers restent dans IndexedDB (`perso-lecteur`), sur le téléphone. Ils ne sont pas dans la sauvegarde ; la liste et les positions (`perso.lecteur`) y sont.
- Testé dans Chrome : import d'une vidéo MP4 et d'un MP3, lecture, avance, vitesse, arrêt automatique, conversion, liens, position après rechargement, suppression, données corrompues, clics au hasard. Pas testé sur iPhone : l'écoute écran verrouillé est à vérifier chez toi.

## perso-47 : Lecteur audio, version complète
- Lecteur plus compact : précédent, −15 s, lecture, +30 s, suivant, puis trois boutons à toucher pour changer la vitesse, la répétition et l'arrêt automatique.
- Outils d'écoute :
  - boucle A-B : on place A et B, on choisit le nombre de passages (3, 5, 10 ou sans fin) et une pause entre deux (0, 2, 4 ou 8 s) pour répéter à voix haute ;
  - signets avec une note : toucher un signet ramène à ce moment ;
  - « Début ici » et « Fin ici » pour sauter l'intro et la fin d'un fichier ;
  - vitesse propre à un fichier ;
  - enchaînement avec le suivant.
- Répétition : un fichier ou toute la liste.
- Playlists : création, filtres (Tout, À écouter, Écoutés, chaque playlist). Un fichier importé alors qu'une playlist est affichée va directement dedans.
- Recherche dans la liste (au-delà de 5 fichiers). Mode « Organiser » : tri (ordre, nom, en cours d'abord, écoutés récemment), flèches pour changer l'ordre, suppression d'une playlist, suppression de tous les fichiers écoutés.
- Fiche d'un fichier (toucher son titre) : renommer, playlist, marquer écouté ou non, enregistrer dans l'app Fichiers (partage iOS), garder l'audio seul, supprimer.
- Écran verrouillé : image générée avec les initiales du titre et la playlist. Le bouton précédent revient au début si la lecture a commencé depuis plus de 5 secondes.
- Temps d'écoute du jour et des 7 derniers jours, affiché aussi sur l'accueil.
- La liste de la version précédente est reprise telle quelle.
- Bug corrigé pendant les tests : toucher « Fin ici » pendant la lecture faisait passer tout de suite au fichier suivant.

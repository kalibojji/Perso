# Changelog V36 (perso-48) : toute l'appli

Audit mesuré sur les 27 pages (écran de 390 px, processeur ralenti 4 fois), puis corrections.

## Accueil
- Accès rapide en haut : tes 7 applis les plus utilisées, triées selon ton usage, plus « Tout », qui ouvre la grille complète.
- Une seule action principale pour la journée : « Mes N minutes ». Dans la carte des objectifs, la séance guidée complète devient un bouton secondaire.
- Questionnaire du matin replié sur une ligne (« Répondre ») au lieu d'occuper un écran entier.
- « Ma progression » passe dans l'onglet Progrès.
- Cartes « Révisions communes » et « Mon sport » réduites à une ligne tant qu'elles sont vides.
- Hauteur de l'accueil, téléphone vide : 2 850 px avant, 1 980 px après.
- L'index de recherche (129 Ko) n'est plus chargé à chaque ouverture : il est lu seulement quand tu cherches (`core/data/recherche.json`). Accueil : 204 Ko avant, 78 Ko après.

## Vitesse
- Mise en cache : une page ou un fichier déjà en cache est servi directement, sans être retéléchargé en arrière-plan à chaque visite. Les mises à jour passent toujours par le changement de version (perso-48).
- Fondu entre les pages (Safari 18.2 et plus) au lieu d'un écran qui clignote.
- Mesures (premier affichage, CPU ralenti 4 fois, Chrome, pas iPhone) : la plupart des pages entre 160 et 330 ms, accueil 416 ms, Médine 744 ms. Le poids de Médine vient de son code et de ses cours, pas d'un fichier en trop.

## Bugs corrigés
- Médine : aucune police ne se chargeait (Figtree ni la police arabe Scheherazade New), à cause d'une déclaration CSS invalide. L'arabe s'affichait avec la police par défaut du téléphone.
- Écoute, Foi et Quiz : la police arabe était demandée sans être déclarée. Elle est maintenant déclarée sur toutes les pages, et téléchargée seulement là où elle sert.

## Ergonomie
- Onglets des pages générées : 12 px au lieu de 10,5 px (11 px quand il y a 6 onglets). English : 12 px au lieu de 11 px.
- Échelle de 0 à 10 (Cap et valeurs) : deux lignes de boutons de 44 px au lieu d'une ligne de boutons de 27 px.
- Cases à cocher : 40 px au lieu de 32 px. « changer la voix » (Écoute) : zone tactile agrandie. Titres repliables : 44 px de haut minimum.
- Médine : le bouton du menu des applis est masqué pendant les exercices. Le contour du titre ciblé par le code n'apparaît plus.

## Contenu
- Simulateur de panne : 10 nouveaux cas, soit 20 au total. Variateur bridé en fréquence, entrée 4-20 mA configurée en 0-20 mA, moteur sur deux phases, régulation PID trop nerveuse, Device ID BACnet en double, interverrouillage de sas désactivé, STO actif, registre d'air neuf qui reste ouvert la nuit (antigel), sondes de compteur d'énergie inversées, humidificateur à électrodes alimenté en eau osmosée.

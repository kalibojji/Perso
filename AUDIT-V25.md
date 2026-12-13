# Audit technique de Perso — V25

Date : 13 décembre 2026.
Base auditée : la version locale V24 (26 pages), comparée au dépôt `kalibojji/Perso` (dernier commit du 11/12/2026 à 18:54).

Méthode : lecture de tous les fichiers du site et analyse automatique (scripts Python et Node). Les tests sont faits dans Chrome via Playwright, sur un serveur local.

Légende :
- **[Testé]** : vérifié par un test exécuté, résultat cité.
- **[Supposé]** : déduit du code ou de la documentation des navigateurs, non vérifié sur iPhone.

---

## 1. Cartographie

### 1.1 État du dépôt publié

- Le dépôt est encore en **V21** (service worker `perso-36`). Les mises à jour 22, 23 et 24 n'y sont pas. La livraison V25 contient donc aussi le contenu des V22 à V24 : 
  - V22 : pédagogie de Médine et d'English ;
  - V23 : cours d'allemand ;
  - V24 : Pro CVC.
- Il contient un fichier vide nommé `download` à la racine, sans utilité : il peut être supprimé.
- Le pack audio est à la racine : `index.json` et 51 fichiers `p-*.bin`, pour environ 160 Mo. Ces fichiers ne sont pas dans la livraison et **ne doivent pas être supprimés**.

### 1.2 Fichiers du site (V25)

| Type | Fichiers |
|---|---|
| Pages HTML | 26 pages autonomes, chacune avec son CSS et son JS intégrés (6,9 Mo au total) |
| JavaScript externe | `core/sauvegarde.js` (nouveau en V25) et `sw.js` |
| CSS externe | aucun |
| JSON | `manifest.json` ; dans le dépôt, `index.json` (index du pack audio) |
| Audio | `p-<langue>-NN-<crc>.bin`, produits par l'outil `generer_voix.py` sur PC |
| Polices | Figtree et Scheherazade, intégrées en base64 dans les pages ; licences `OFL-*.txt` |
| Icônes | `icon-192.png`, `icon-512.png`, `apple-touch-icon.png` |

Poids des pages :
- `medine.html` 2,4 Mo
- `english.html` 595 Ko
- `ecoute.html` 361 Ko
- `pro.html` 345 Ko
- `priere.html` 277 Ko
- `index.html` 265 Ko
- `savoir.html` 210 Ko
- `reprise.html` 190 Ko
- `quiz.html` 182 Ko
- `deutsch.html` 153 Ko
- `arene.html` 139 Ko
- `foi.html` 135 Ko
- `entretien.html` 121 Ko
- `finance.html` 117 Ko
- toutes les autres : entre 84 et 107 Ko

### 1.3 Blocs communs copiés dans chaque page

| Bloc | Rôle | Taille | Copies |
|---|---|---|---|
| Redirection PIN | renvoie vers l'accueil si le code n'est pas saisi | 0,2 Ko | 25 |
| `garde` (V25) | point de restauration automatique | 2,4 Ko | 26 |
| Journal d'erreurs | `perso.errlog` et bandeau « Recharger » | 1,8 Ko | 23 |
| Moteur de voix | pack audio, voix Gemini, voix système | 17 Ko | 26 |
| Couche IA | `window.claude.use`, via Gemini ou l'API Anthropic | 5 Ko | 26 |
| `fx` (V25) | confettis locaux | 1,9 Ko | 26 |
| Police Figtree (base64) | typographie | 38 Ko | 26 |

Au total, environ **1,8 Mo sur 6,9 Mo** sont des duplications : 1 Mo de polices et environ 650 Ko de scripts communs.

### 1.4 Navigation et dépendances

- **Accueil** : il donne accès à toutes les pages par des liens directs. Chaque page a un bouton qui ouvre un sélecteur d'applis.
- **Dépendances entre pages :** elles ne s'appellent pas entre elles. L'accueil lit les clés de stockage des autres modules pour afficher un résumé : `reprise.v1`, `perso.pro.v1`, `perso.savoir.v1`, `perso.cap`, `perso.foi`, etc.
- **Ressources externes chargées à la demande :**
  - `pdf.js` depuis cdnjs, uniquement dans Entretien, lors d'un import de PDF ;
  - API Coran (alquran.cloud, everyayah, mp3quran, qurancdn) dans Médine et Foi ;
  - API d'anglais (dictionaryapi.dev, LanguageTool, Tatoeba) ;
  - Mawaqit pour les horaires de prière ;
  - Gemini et Anthropic pour l'IA.

### 1.5 Outils de génération

Ils sont **dans l'espace de travail de Claude et pas dans le dépôt** :
- `build.py` et `rebuild.py` génèrent 16 pages à partir du gabarit `enfant.html` ;
- les sources JS par page ;
- `collect.py` et `generer_voix.py` pour le pack audio.

Les pages HTML restent la source de vérité modifiable. Si l'espace de travail était perdu, il faudrait maintenir le HTML à la main. **À traiter en V26** (voir l'architecture).

### 1.6 Service worker (`sw.js`)

Fonctionnement :
- **Installation :** il met en cache les 26 pages, soit environ 7 Mo à chaque nouvelle version.
- **Pages :** stratégie « cache d'abord, mise à jour en arrière-plan ». La page en cache s'affiche, et la nouvelle version n'est vue qu'**à l'ouverture suivante**. C'est pour cela qu'il faut parfois fermer et rouvrir l'appli 2 ou 3 fois après une mise à jour.
- **Pack audio :** il a son cache à part (`audio-perso`), conservé d'une version à l'autre. `index.json` passe d'abord par le réseau, les `.bin` d'abord par le cache.

Défauts :
- aucune information « nouvelle version disponible » ;
- tout le site est retéléchargé, même si une seule page a changé.

---

## 2. Stockage

### 2.1 localStorage : inventaire des clés

**Données personnelles et pédagogiques** (incluses dans les sauvegardes) :

| Clé | Module |
|---|---|
| `medine-vocab-v1` et `medine-vocab-v1-bak` | Médine : progression, cartes, guide, examens (`-bak` est une copie de secours interne) |
| `perso.medcorr`, `perso.hello` | Médine : corrections, accueil |
| `english-pro-v1` et `english-pro-v1-bak` | English Pro |
| `perso.interview`, `perso.sim`, `perso.lex` | Entretien en anglais |
| `reprise.v1` | Sport, nutrition, forme du jour |
| `perso.pro.v1` | Pro CVC |
| `perso.savoir.v1` | Savoir et mémoire |
| `perso.de`, `perso.deutsch.cours` | Deutsch |
| `perso.cap` | Cap et valeurs |
| `perso.foi`, `perso.foi.au` | Foi |
| `perso.priere` | Prière (lieu, réglages) |
| `perso.famille` | Famille |
| `perso.enfant` | Éveil de bébé (les photos sont dans IndexedDB) |
| `perso.sante` | Santé |
| `perso.projets` | Projets |
| `perso.carriere`, `perso.offre` | Carrière, offres |
| `perso.finance` | Finance |
| `perso.histoires` | Histoires |
| `perso.ecoute`, `perso.ecoute.pos`, `perso.ecoute.log`, `perso.ecoute.lg` | Écoute |
| `perso.quiz` | Quiz |
| `perso.arene`, `perso.arene.pl`, `perso.arene.df`, `perso.echecs` | Arène |
| `perso.panne`, `perso.chantier` | Simulateurs |
| `perso.conv`, `perso.conv.n`, `perso.conv.lg` | Conversation |
| `perso.assist.pref`, `perso.assist.h` | Assistant photo |
| `perso.plan`, `perso.skills`, `perso.revue`, `perso.lastbk` | Accueil : plan du jour, revue, date du dernier export |
| `perso.voix` | Réglages des voix |

**Secrets** (jamais exportés) :
- `perso.pin` : empreinte du code ;
- `perso.ai` : fournisseur, clé API et modèle.

**Caches régénérables** (exclus des sauvegardes) :
- `qt1:<sourate>`, `jz1:<sourate>`, `fltm:<…>` : textes du Coran téléchargés par Médine ;
- `perso.errlog`, `perso.voix.manque` ;
- `perso.core.*` : état interne de la V25.

**sessionStorage** (non persistant) : `perso.ok` (déverrouillage), `perso.tab`, `perso.foc`.

### 2.2 IndexedDB

| Base | Contenu | Personnel ? |
|---|---|---|
| `perso-photos` | photos du journal d'Éveil de bébé (data URL JPEG) | **Oui**. Absent des anciennes sauvegardes, désormais exportable |
| `app-sauvegarde` | copie interne de secours de Médine et English | doublon |
| `perso-tts` | cache des voix IA | non (régénérable) |
| `medine-audio`, `medine-voix` | audio du Coran et des mots téléchargés | non (régénérable) |
| `perso-core` (V25) | points de restauration | sauvegarde |

### 2.3 Risques de perte constatés

| Risque | Gravité | État en V25 |
|---|---|---|
| Aucune sauvegarde automatique ; seul l'export manuel existait | Élevée | **Corrigé** : points de restauration automatiques |
| Les photos de bébé n'étaient dans aucun export | Élevée | **Corrigé** : export avec photos en option, testé |
| L'ancienne restauration écrivait sans vérification, sans contrôle d'intégrité, sans retour arrière ; un fichier tronqué mais lisible était appliqué | Élevée | **Corrigé** |
| Saturation du localStorage (environ 5 Mo sur Safari) : les textes du Coran et les copies `-bak` occupent de la place ; une écriture refusée peut faire perdre une progression | Moyenne | **Surveillé** : jauge et alerte à 70 %. Déplacer les caches vers IndexedDB est prévu en V26 |
| Effacement par Safari des données d'un site peu utilisé | Moyenne | **Atténué** : seul un fichier exporté hors du téléphone protège vraiment ; la V25 rappelle l'âge du dernier export |
| L'ancien export embarquait les caches du Coran (fichier lourd) | Faible | **Corrigé** |
| Doublons : chaque module a une seule clé, donc pas de doublon à la restauration ; une restauration répétée donne le même état | — | **Vérifié** |

---

## 3. Sécurité

| Élément | Constat | Risque réel | Mesure |
|---|---|---|---|
| Code PIN | Empreinte SHA-256 de « perso: » + code (repli non cryptographique si `crypto.subtle` est absent) ; déverrouillage gardé dans sessionStorage | **Ce n'est pas une authentification.** 4 chiffres se cassent en un instant, et les données sont lisibles en clair par quiconque a accès au navigateur déverrouillé. C'est un verrou contre les curieux | Documenté ; le libellé des réglages le dit déjà |
| Clé API (Gemini ou Anthropic) | En clair dans `perso.ai` | Lisible par tout script de l'origine `kalibojji.github.io` (y compris d'autres projets GitHub Pages du même compte) et par quiconque a le téléphone déverrouillé | Recommandations ci-dessous |
| Script tiers des confettis (jsDelivr), chargé dans les 26 pages | Un script externe s'exécute avec accès à localStorage, donc à la clé API | Chaîne d'approvisionnement : un CDN compromis pourrait lire la clé | **Corrigé** : confettis réécrits en local, aucun script tiers permanent |
| `pdf.js` (cdnjs) dans Entretien, à la demande | Script tiers sans contrôle d'intégrité (SRI) | Même risque, mais seulement lors d'un import de PDF | À traiter en V26 : copie locale ou SRI |
| Clé Gemini dans l'URL (`?key=`) | Pratique documentée par Google ; la clé ne transite qu'en HTTPS vers Google | Faible | Inchangé (pas de modification non testable de l'IA) |
| Appel Anthropic direct depuis le navigateur | En-tête « dangerous-direct-browser-access » | Clé exposée comme ci-dessus | Plafond de dépense conseillé |
| Données envoyées à des tiers | Textes vers LanguageTool, Tatoeba et dictionaryapi (anglais), photos et textes vers Gemini ou Anthropic. Avec Gemini gratuit, Google peut utiliser les requêtes | Confidentialité | Déjà signalé dans l'interface pour Gemini |
| Exports | Excluent le PIN et la clé IA | — | **Testé** : la clé et le PIN sont absents du fichier |

**Recommandations pour une appli statique** (les limites ne disparaissent pas) :
1. **Clé Gemini :** dans Google AI Studio ou Google Cloud, restreindre la clé aux référents HTTP `https://kalibojji.github.io/*` et à l'API Generative Language seule. Une clé volée devient alors inutilisable ailleurs.
2. **Clé Anthropic :** fixer un plafond de dépense mensuel bas dans la console.
3. Ne jamais héberger d'autre projet sur `kalibojji.github.io` sans se rappeler qu'il partage l'origine, donc le stockage.
4. Pour un vrai secret, il faudrait un serveur intermédiaire. C'est exclu par les contraintes du projet.

---

## 4. Performance

Mesures **[Testé]** : Chrome sans interface, processeur ralenti ×4, écran de 390 × 844, serveur local, cache désactivé. Valeurs médianes sur 3 chargements, en ms, mesurées en V24.

Ce ne sont **pas** des mesures sur iPhone : le réseau n'est pas simulé, et le moteur de Safari diffère.

| Page | Premier affichage | Chargement complet |
|---|---|---|
| index | 188 | 191 |
| medine | 668 | 717 |
| english | 420 | 429 |
| priere | 408 | 440 |
| pro | 336 | 357 |
| foi | 348 | 352 |
| cap | 348 | 348 |
| autres | 160 à 336 | 177 à 328 |

Analyse :
- **Médine (2,4 Mo) :**
  - 392 Ko de polices en base64 (3 fichiers WOFF, dont Scheherazade, déjà présente dans Prière) ;
  - deux scripts de données de 756 Ko et 888 Ko (lexique, phrases, cours) analysés à chaque ouverture.
  - Réduction possible : polices en fichiers partagés mis en cache (−392 Ko), données découpées par leçon et chargées à la demande. Objectif : moins de 700 Ko au premier affichage, sans perte de contenu.
- **Ensemble du site :** extraire les polices et les scripts communs dans des fichiers partagés retire environ 1,8 Mo et accélère toutes les pages après la première visite.
- **Service worker :** il retélécharge 7 Mo à chaque version. Avec des fichiers partagés et versionnés, une mise à jour ne retéléchargerait que ce qui change.

---

## 5. Compatibilité iPhone

| Point | Statut | Détail |
|---|---|---|
| Affichage et navigation | [Testé] en émulation Chrome 390 px ; [Supposé] sur Safari | Aucun débordement horizontal sur les 26 pages (exploration automatique) |
| Installation sur l'écran d'accueil | [Supposé] | Manifest correct, `apple-mobile-web-app-capable` présent |
| Stockage | [Supposé] | Sur iPhone, le stockage de l'appli installée sur l'écran d'accueil est séparé de celui de Safari : il faut exporter depuis l'un et restaurer dans l'autre |
| Effacement automatique | [Supposé] | Safari peut effacer les données d'un site non installé après plusieurs jours sans visite. Les applis installées sont moins exposées, mais rien n'est garanti |
| `navigator.storage.persist()` | [Supposé] | Demandé ; le résultat est affiché dans Réglages en V25 |
| Audio (synthèse et pack) | [Testé] avec une voix simulée dans Chrome ; avec retours réels de l'utilisateur sur iPhone | Safari ne donne aux pages que les voix « compactes » |
| Reconnaissance vocale | Non utilisée aujourd'hui ; [Supposé] pour V32 | `webkitSpeechRecognition` existe sur Safari iOS récent avec des limites (connexion requise, durée) : à tester sur l'appareil avant de bâtir dessus |
| Hors ligne | [Testé] dans Chrome | Pas encore testé sur iPhone en mode avion |
| Partage de fichier (export) | [Supposé] | Sur iPhone, l'export ouvre la feuille de partage (« Enregistrer dans Fichiers ») |
| Mises à jour | [Constaté par l'utilisateur] | Il faut parfois rouvrir l'appli plusieurs fois (service worker) |

---

## 6. Préserver les données actuelles

1. **Avant d'installer la V25 :** depuis l'appli installée sur l'écran d'accueil, Réglages → Sauvegarde → Télécharger. Garder le fichier dans Fichiers ou iCloud.
2. **Au premier lancement de la V25,** un point de restauration « Premier lancement » est créé automatiquement avant tout autre code.
3. **À chaque version suivante,** un point « Avant une mise à jour » est créé au premier chargement de la nouvelle version, avant que les modules ne modifient leurs données.
4. Les anciens fichiers de sauvegarde (format 1) restent lisibles ; leur restauration a été testée.

---

## 7. Travaux de la V25 et suite

Réalisé en V25 : voir `CHANGELOG-V25.md`.

Reste à faire, par priorité, avec impact sur la feuille de route :
1. **V26 (Perso Core) :**
   - fichiers partagés (polices, moteur de voix, couche IA, garde) ;
   - caches du Coran déplacés vers IndexedDB ;
   - sources de génération versionnées dans le dépôt (`outils/`) ;
   - `pdf.js` en local ;
   - schéma de données versionné par module.
   
   Ces fondations conditionnent le moteur de révision commun.
2. **V34 avancée en partie dans V26 :** la réduction de poids de Médine est liée aux fichiers partagés.
3. **Avant V32 :** tester la reconnaissance vocale sur ton iPhone. C'est un prototype de 10 minutes, qui décidera de l'approche.

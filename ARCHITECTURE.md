# Architecture de Perso

Ce document décrit l'état final (`perso-43`). Il est mis à jour à chaque version.

## Principes

1. **Le stockage local est la source de vérité.** Pas de compte, pas de serveur obligatoire, pas de synchronisation.
2. **Une page reste autonome :** si un fichier partagé manque, la page doit encore s'ouvrir et garder ses données.
3. **Pas de framework :** du JavaScript simple, puis des modules ES pour le cœur commun.
4. **Toute modification du format des données passe par une migration,** précédée d'un point de restauration.
5. **Rien n'est déclaré terminé sans test.** Les tests sur iPhone sont listés à part.

## État en V25

```
perso/
  index.html            accueil, réglages, sauvegarde (monte core/sauvegarde.js)
  <25 pages>.html       une appli par page, CSS et JS intégrés
  core/sauvegarde.js    export, analyse, restauration, points de restauration, stockage
  sw.js                 cache hors ligne (pages), cache audio séparé
  manifest.json, icônes, licences des polices
  (dans le dépôt seulement) index.json et p-*.bin : pack audio
```

Ordre d'exécution dans chaque page :
1. Redirection PIN.
2. **`garde`**. Il lit le localStorage de façon synchrone, avant tout code applicatif, puis écrit un point de restauration dans IndexedDB (`perso-core`, magasin `snap`) dans deux cas :
   - la version a changé (`perso.core.v` ≠ version de la page) ;
   - le dernier point date de plus de 20 heures **et** les données ont changé (empreinte FNV-1a).

   Les points sont conservés ainsi : 7 automatiques, 5 de mise à jour, 3 d'avant restauration et 5 manuels.
3. Journal d'erreurs, moteur de voix, couche IA, `fx` (confettis locaux).
4. Code de l'appli.

### Format d'export (format 2)

```json
{
  "app": "perso", "format": 2, "cree": "ISO-8601", "version": "perso-40",
  "appareil": "iPhone", "resume": {"cles": 0, "photos": 0, "modules": {}},
  "contenu": {"ls": {"clé": "valeur texte"}, "ph": {"id": "data:image/jpeg;base64,…"}},
  "controle": "sha256:<hex du JSON canonique de contenu>"
}
```

- Le JSON canonique trie les clés de `ls` et de `ph`.
- L'empreinte FNV-1a sert de repli si `crypto.subtle` est absent, en contexte non HTTPS.
- **Exclus de l'export :**
  - les secrets : `perso.pin`, `perso.ai` ;
  - les caches : `qt1:*`, `jz1:*`, `fltm:*`, `perso.errlog`, `perso.voix.manque`, `perso.core.*`.
- **Format 1** (avant la V25) : `{app, v:1, date, data}`. Il est lu et converti. Comme il n'a pas d'empreinte, sa restauration le signale.

### Restauration

Elle suit quatre étapes :
1. **Analyse :** JSON, application, format, empreinte, valeurs lisibles et différences avec l'état actuel.
2. **Point de restauration « avant restauration »** de l'état actuel. S'il échoue, la restauration est refusée, sauf confirmation explicite.
3. **Écriture** des clés, puis **relecture et comparaison** de chaque clé. Les photos sont écrites dans `perso-photos`.
4. **Rapport :** données vérifiées, échecs (stockage plein, par exemple), points de retour.

Les données absentes de la sauvegarde sont conservées : une restauration ne supprime rien.

## Cible V26 : Perso Core

```
perso/
  core/
    garde.js        point de restauration au chargement (script classique, synchrone)
    stockage.js     accès localStorage et IndexedDB, migrations versionnées par module
    revision.js     moteur de répétition espacée commun (FSRS)
    activite.js     journal d'activités (date, module, durée, résultat)
    voix.js         moteur audio (aujourd'hui copié dans 26 pages)
    ia.js           couche IA avec quotas et solutions de secours
    sauvegarde.js   (V25)
    polices/        Figtree et Scheherazade en WOFF2, mises en cache une fois
  outils/           générateurs et tests, versionnés dans le dépôt
```

### Choix et justifications

- **Modules ES** pour le cœur : Safari iOS les prend en charge, et ils évitent les variables globales.
  - Exception : `garde.js` reste un script classique, car il doit s'exécuter de façon synchrone avant tout le reste.
- **IndexedDB** pour les données structurées et volumineuses :
  - historique des révisions ;
  - séances de sport ;
  - caches du Coran.
  
  Le localStorage (environ 5 Mo) reste pour les préférences et l'état léger.
- **Migrations :** chaque module déclare `schema: n` et une suite de fonctions `n → n+1`. Une migration s'exécute après un point de restauration, et seulement si l'ancienne version est connue.
- **Révision commune :** une notion a un identifiant stable `module:leçon:élément` et un historique de réponses. Le planificateur (FSRS) décide de l'échéance. Chaque module garde ses propres exercices et ne remonte au cœur que le résultat.

### Ce que l'on évite

- Une couche d'abstraction générique sur tout le stockage : seules les données partagées passent par le cœur.
- Réécrire les 26 pages d'un coup : elles migrent une par une, en commençant par Médine, English et Reprise.


## État en V26

```
perso/core/
  garde.js        point de restauration (script classique synchrone, en tête de page)
  base.js         journal d'erreurs, moteur de voix, bandeau « nouvelle version »
  ia.js           couche IA (Gemini ou Anthropic) exposée en window.claude.use
  fx.js           confettis locaux
  revision.js     moteur de révision commun (FSRS), état dans localStorage « perso.rev »
  revision-ui.js  carte et session « Révisions communes » de l'accueil
  sauvegarde.js   export, restauration, points de restauration
  polices/        Figtree, Scheherazade New
```

**Pourquoi des scripts classiques et non des modules ES :** le code des 26 pages est synchrone et appelle ces fonctions dès son exécution. Un module ES est différé et ne serait pas encore disponible à ce moment-là. Le passage aux modules se fera page par page, quand chaque page sera réécrite.

### Données du moteur de révision

`perso.rev` (localStorage, inclus dans les sauvegardes et les points de restauration) :

```json
{"v":1,
 "c":{"medine:1.0.af":{"fs":{"s":2.3,"d":5.1},"lr":"2026-12-13","d":"2026-12-15","r":3,"b":2,"lap":0,"h":"313","c0":"2026-12-13"}},
 "ob":{"medine":[["1.0.af",3,"2026-12-13"]]},
 "w":{"medine":[21 poids FSRS personnalisés]},
 "j":{"2026-12-13":30}}
```

- `c` : état par notion. `fs` = stabilité et difficulté, `lr` = dernière révision, `d` = échéance, `r` = nombre de révisions, `lap` = oublis, `h` = 16 dernières notes, `c0` = date de création.
- `ob` : révisions faites dans la file commune, en attente de réapplication dans Médine ou English.
- `w` : poids FSRS personnalisés, recopiés depuis Médine et English.
- `j` : nombre de révisions par jour.

Contenu affichable : base IndexedDB `perso-rev`, magasin `notion` (recto, verso, langues, leçon). Il est régénérable, car chaque appli le réinscrit à son ouverture.

### Contrat d'un module

1. **À l'ouverture :** `PersoRevision.synchro(module, {cartes, poids, appliquer})`, puis `PersoRevision.inscrire(module, notions)`.
2. **À chaque réponse :** `PersoRevision.noter('module:id', note de 1 à 4, {carte}` ou `{local:1})`.
3. **Liste « à revoir » du module :** `PersoRevision.estDu('module:id', valeurParDéfaut)`.

### Versions des formats de données

| Donnée | Version | Migration |
|---|---|---|
| Export | format 2 | format 1 → 2 à la lecture |
| `perso.rev` | 1 | création à partir des états des modules (idempotente) |
| Caches du Coran | IndexedDB `medine-audio` | localStorage → IndexedDB (V26, idempotente, suppression après vérification) |
| Modules (`medine-vocab-v1`, `english-pro-v1`, `reprise.v1`, `perso.pro.v1`…) | v1 | migrations internes à chaque module (ex. `fixS` de Médine) |

Aucun mécanisme générique de migration n'a été ajouté : les deux migrations de la V26 sont locales et idempotentes. Un registre commun ne sera créé que si une migration touche plusieurs modules à la fois.


## Ajouts V27 à V34

```
perso/core/
  accueil.js   Ma journée, Mes N minutes, Mon sport, Ma progression, bilan de la semaine, rappels calendrier (index)
  tableau.js   tableau de bord transversal (index, onglet Progrès)
  oral.js      reconnaissance vocale et comparaison mot à mot (toutes les pages)
```

- `index.html` monte `PersoAccueil` (dans `#acc_j`, `#acc_s`, `#acc_p`, `#rvcard`) et `PersoTableau` (dans `#tdbx`).
- `PersoRevisionUI.lancer({ids, titre, fin})` : une session de révision pilotée par « Mes minutes », qui rend la main à la fin.
- `PersoRevision.aujourdhui()` : révisions du jour par matière, utilisées pour cocher automatiquement les objectifs de l'accueil.
- `window.PersoIA.etat()` : clé, connexion, quota du jour, pause en cours.
- **Module `medineg`** : règles et pièges de Médine dans la file commune. Ils ne sont jamais réappliqués aux cartes de mots de Médine.

### Règles de conception suivies

- **Des règles fixes** pour la planification, les conseils sportifs et le bilan de la semaine : un même état donne toujours le même résultat, et le résultat est explicable.
- **L'IA uniquement pour corriger un texte libre et pour la conversation**, toujours avec une solution de secours sans IA.
- **Aucune donnée inventée** : chaque chiffre affiché vient d'une clé de stockage citée dans le tableau des données.


## Finalisation

- `core/data/medine-tomes.json` : contenu des autres livres de Médine. La fonction `TOMESF()` le charge de façon asynchrone et renvoie une liste vide tant qu'il n'est pas arrivé. Toutes les vues concernées gèrent ce cas.
- `core/pdf/` : `pdf.js` chargé par `import()` à la demande dans Entretien.
- `outils/` : générateurs (`rebuild.py page.html`), sources des pages générées, `core_src/assembler.py` pour `core/revision.js`, tests Playwright.
- Module `quiz` (« Culture générale ») dans le moteur de révision, alimenté par les erreurs du Quiz du jour.

## V35

- Reprise : plan de course `RP` (`c5` : 0 à 5 km, 9 semaines ; `c10` : 5 à 10 km, 8 semaines) dans `S.rplan`. Vue minuteur guidée `V.rprun` (voix, vibration, Wake Lock). Une séance terminée est enregistrée dans `S.libre`. Source : `outils/core_src/reprise_plan.js`.
- English : 8 mises en situation chantier `CHS`, résultats dans `S.chant`. Source : `outils/core_src/english_chant.js`.
- Médine : contenu de lecture `MX` par leçon (texte, 2 questions, dialogue). Il alimente le type d'exercice `tx` (lecture et compréhension), les exercices de compréhension `co`, de lecture `le` et de traduction. Source : `outils/core_src/medine_mx.py` et `medine_mx.js`.

- Lecteur audio (`lecteur.html`, source `outils/sources/lecteur.js`) : élément `Audio` unique et Media Session, comme le lecteur du Coran de Médine. Fichiers dans IndexedDB `perso-lecteur`/`f` (clé : identifiant), liste dans `perso.lecteur` = `{it:[{id,n,ty,k,sz,du,po,dn,ad,u,cv}],rate,auto,cur}`.

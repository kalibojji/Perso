# Outils de Perso

Ces fichiers servent à **reconstruire** certaines pages et à **tester** le site. Le site n'en a pas besoin pour fonctionner.

## Contenu

- `build.py`, `rebuild.py` : générateurs de 16 pages (arene, cap, famille, deutsch, foi, carriere, sante, projets, ecoute, quiz, finance, histoires, conversation, offre, chantier, panne) à partir du gabarit `enfant.html` et des sources de `sources/`.
- `sources/` : code JavaScript propre à chacune de ces pages.
- `core_src/` : sources du moteur de révision (`assembler.py` reconstruit `core/revision.js`), de l'atelier de Médine et du tableau de bord sportif.
- `tests/` : tests automatiques (`fuzz.py` : clics au hasard ; `corrupt.py` : stockage corrompu). Ils demandent Python 3, Playwright et un serveur local sur le port 8765.

## Reconstruire une page (depuis la racine du dépôt)

```
python outils/rebuild.py deutsch.html
python outils/core_src/assembler.py
```

Toutes les pages générées sont reproduites à l'identique à partir de ces sources (vérifié).

## Lancer les tests

```
python -m http.server 8765
python outils/tests/fuzz.py index.html 200 2
python outils/tests/corrupt.py
```

La variable d'environnement `CHROME` permet d'indiquer le chemin d'un Chrome installé. Sans elle, Playwright utilise son propre Chromium.

Les autres pages (index, medine, english, entretien, assistant, priere, reprise, pro, savoir, enfant) sont écrites à la main : leur fichier HTML est leur source.

# Portfolio de Mathys

Site en ligne : https://mathyscoupet-afk.github.io/

Portfolio réalisé dans le cadre du cours « Concevoir des applications web intelligentes » (ESDHEM, prépa ECG).

## Fichiers

- `index.html` : la structure de la page (présentation, compétences, projets, contact)
- `style.css` : l'apparence (couleurs, mise en page, version téléphone, mode sombre)
- `script.js` : les interactions (bouton contact, bouton mode sombre)

## Historique

1. **TP1** : création du dépôt, dépôt des 3 fichiers et activation de GitHub Pages.
2. **TP3** : ajout d'un bouton « mode sombre ».

## Ce que l'IA a fait (honnêteté)

Le code a été généré avec l'aide d'un assistant IA (Claude), à partir de ce prompt :

> Mon site a index.html, style.css et script.js. Ajoute un bouton qui passe la page en mode sombre.
> Garde mon code, ajoute des commentaires en français et dis-moi ce que tu as changé dans chaque fichier.

Changements du mode sombre :

- `index.html` : ajout d'un bouton `#theme` dans l'en-tête.
- `style.css` : les couleurs sont des variables (`--fond`, `--texte`…). La classe `body.sombre` remplace ces variables par des couleurs sombres.
- `script.js` : au clic, on ajoute ou retire la classe `sombre` sur `<body>` et on mémorise le choix dans le navigateur (`localStorage`).

J'ai relu et testé chaque changement avant de le publier.

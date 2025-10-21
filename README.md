# Nebula Journal - by kalasa.inc

Site statique simple (journal / blog) prêt pour GitHub Pages.

## Comment utiliser
1. Crée un nouveau dépôt GitHub (public est ok) et pousse les fichiers.
2. Dans les paramètres du repo -> Pages, choisis la branche `main` et le dossier `/`.
3. Accède à `https://<ton-utilisateur>.github.io/<ton-repo>/index.html`.

## Remarques
- Le site utilise `localStorage` pour stocker les articles. Cela veut dire que les articles sont sauvegardés dans ton navigateur seulement (pas sur un serveur). Si tu veux que plusieurs personnes publient depuis différents appareils, il faut ajouter une API / base de données.
- Pour partager les articles entre visiteurs, tu peux générer un export JSON (à ajouter) et l'importer sur un autre navigateur.
- Mot de passe de l'éditeur par défaut : `1234` (change-le dans `assets/js/publisher.js`).

## Idées d'amélioration
- Remplacer `localStorage` par une petite API (Firebase / Supabase / GitHub Actions + fichiers MD)
- Ajouter Markdown + éditeur riche
- Ajouter pagination et recherche

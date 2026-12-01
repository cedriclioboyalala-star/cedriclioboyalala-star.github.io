# Refonte du site scientifique — 28 novembre 2026

## Ce qui a changé

Le site n'est plus structuré principalement autour de la PASET/IPAT. Il repose désormais sur deux axes de recherche de même importance :

- **Certification, conformité et sécurité des aérodromes** : deux publications, DOI `10.5281/zenodo.24617989` et `10.5281/zenodo.24618785`.
- **Connectivité aérienne, PASET/IPAT et transformation territoriale** : deux publications, DOI `10.5281/zenodo.21860626` et `10.5281/zenodo.21861419`.

La page d'accueil contient un menu clair, des présentations équilibrées des deux axes, une bibliothèque de quatre publications avec **filtres**, **recherche textuelle** et **tri**, une section Méthodes & contributions et le profil scientifique avec ORCID.

Chaque publication a une **page complète** et unifiée : titre, version, date, nombre de pages, couverture provenant de son PDF d'origine, résumé scientifique, Abstract en anglais, mots-clés, citation bibliographique, accès au DOI, au PDF et à Zenodo. La première étude PASET/IPAT comprend désormais aussi l'Abstract anglais présent dans son PDF d'origine.

## Fichiers à transférer dans le dépôt

**Tous les fichiers de ce ZIP se trouvent directement à la racine.**

### Remplacer

- `index.html`
- `article1.html`
- `article2.html`
- `certification-aerodromes.html`
- `certification-aerodromes-rdc.html`
- `sitemap.xml`
- `robots.txt`
- `README_MISE_A_JOUR.md` (guide, facultatif sur le site)

### Ajouter

- `styles.css` — style partagé des cinq pages
- `site.js` — filtres, recherche, tri et copie des références
- `couverture-paset-ipat.webp` — image tirée du PDF publié
- `couverture-paset-rdc.webp` — image tirée du PDF publié
- `favicon.svg` — pictogramme simple du profil

### Conserver / vérifier la présence

- `article1-paset-ipat.pdf`
- `article2-paset-rdc.pdf`
- `certification-aerodromes-novembre-2026.pdf`
- `certification-aerodromes-rdc-novembre-2026.pdf`
- `couverture-certification-aerodromes.webp`
- `couverture-certification-aerodromes-rdc.webp`
- `google5567eaf912764835.html` — vérification Google existante, ne pas supprimer

L'ancien `publication.css` n'est plus nécessaire. Le supprimer du dépôt si présent pour éviter des fichiers inutilisés.

## Déploiement automatique Cloudflare Pages

Si le projet Cloudflare Pages est relié à ce dépôt GitHub et que le déploiement automatique est activé :

1. Décompresser le ZIP.
2. Charger **les fichiers eux-mêmes** à la racine de la branche de production du dépôt GitHub. Ne pas transférer le ZIP comme fichier unique et ne pas ajouter de dossier parent.
3. Enregistrer le commit.
4. Vérifier le déploiement dans **Cloudflare → Workers & Pages → projet → Deployments**.
5. Ouvrir l'URL du site. Vider le cache du navigateur (Ctrl+F5) si l'ancienne version apparaît encore.
6. Tester : boutons d'axes, recherche (par exemple `OACI`, `PASET`), les quatre fiches, les quatre téléchargements PDF, et les DOI.

Le déploiement **n'a pas été déclenché** depuis cette conversation. Le ZIP représente le site prêt à publier, pas une mise en ligne confirmée.

## Contrôles réalisés

- Rendu Chromium en largeur bureau (1440 px) et mobile (390 px) à partir des sources locales.
- Aucune erreur JavaScript dans les tests.
- Recherche et filtres vérifiés : 4 publications, 2 pour chaque axe.
- Aucune largeur horizontale parasite à 390 px sur les cinq pages HTML.
- Vérification de tous les fichiers locaux référencés et du plan du site XML.
- Les quatre PDF et les quatre DOI originaux sont conservés ; aucun nouveau DOI ni statut d'évaluation par les pairs n'est revendiqué.

## Remarque sur les adresses

Les balises `canonical` et le plan du site utilisent l'URL du dépôt GitHub Pages existant :
`https://cedriclioboyalala-star.github.io/`

Si un domaine Cloudflare distinct est devenu l'adresse canonique du site, remplacer l'URL canonique et la base du `sitemap.xml` par ce domaine pour éviter les doublons d'indexation.


### Version enrichie du 30 novembre 2026
Les quatre pages de publication ont été approfondies avec problématiques, démarches méthodologiques, contenus scientifiques détaillés, tableaux de synthèse, limites, perspectives et sommaires internes. Les PDF, DOI et fichiers de vérification sont conservés.

Pour GitHub Pages : décompresser le ZIP à la racine du dépôt `cedriclioboyalala-star.github.io`, remplacer `article1.html`, `article2.html`, `certification-aerodromes.html`, `certification-aerodromes-rdc.html`, `styles.css` et conserver les autres fichiers déjà présents. Déployer via un commit sur la branche configurée dans Pages. Vérifier les 4 pages et le rendu mobile.

Important : ce ZIP est un livrable prêt à publier ; il ne déclenche pas de déploiement automatique tant qu’il n’est pas envoyé au dépôt GitHub.

# Mathématiques – 2e année · Ihsèn Ben Salah

Site de cours et d'exercices, classés par unité (9 à 16). Chaque document peut être ouvert ou téléchargé.

## Ajouter un document

1. Ouvrir le dossier de l'unité dans le dépôt GitHub, par exemple `documents/unite-10/cours/`.
2. Cliquer sur **Add file > Upload files**, glisser le PDF, puis **Commit changes**.
3. Attendre environ une minute : la liste se met à jour toute seule et le document apparaît sur le site.

Les dossiers à utiliser :

| Contenu | Dossier |
|---|---|
| Cours de l'unité 9 | `documents/unite-9/cours/` |
| Exercices de l'unité 9 | `documents/unite-9/exercices/` |
| Unités 10 à 16 | `documents/unite-10/…` jusqu'à `documents/unite-16/…` |

Conseils :
- Pour garder l'ordre, numéroter les fichiers : `1 - Les tables de valeurs.pdf`, `2 - Les graphiques.pdf`. Le numéro du début n'est pas affiché sur le site.
- Éviter les caractères `#` et `?` dans les noms de fichiers.
- Un fichier ne doit pas dépasser 100 Mo. Les PDF sont recommandés.
- Pour retirer un document : ouvrir le fichier sur GitHub, cliquer sur la corbeille, puis **Commit changes**.
- Tout ce qui est dans `documents/` est public. N'y mettre que des documents que l'on accepte de partager avec tout le monde.

## Mettre le site en ligne (une seule fois)

1. Créer un dépôt **public** sur GitHub (par exemple `maths-2e-annee`).
2. Y envoyer tous les fichiers de ce dossier, avec `index.html` à la racine du dépôt (pas dans un sous-dossier). Vérifier que le dossier `.github` est bien envoyé.
3. Aller dans **Settings > Pages**. Sous **Build and deployment**, choisir **Deploy from a branch**, la branche `main` et le dossier `/ (root)`, puis **Save**.
4. Après une ou deux minutes, le site est disponible à l'adresse `https://NOM-UTILISATEUR.github.io/maths-2e-annee/`.

Si la liste des documents ne se met pas à jour : dans **Settings > Actions > General**, descendre à **Workflow permissions**, choisir **Read and write permissions**, puis **Save**. Dans l'onglet **Actions**, on peut aussi relancer « Mettre à jour la liste des documents » avec **Run workflow**.

## Modifier les titres des unités

Ouvrir `data.js` dans le dépôt et cliquer sur le crayon pour le modifier.

## Contenu du dépôt

- `index.html`, `about.html`, `style.css`, `script.js` : le site.
- `data.js` : les unités et leurs titres.
- `documents/` : les fichiers à télécharger.
- `documents.js` : la liste des fichiers, créée automatiquement (ne pas la modifier).
- `generer_liste.py` et `.github/` : la mise à jour automatique de la liste.

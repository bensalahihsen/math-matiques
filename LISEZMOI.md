# Mathématiques – 2e année · Ihsèn Ben Salah

Site de cours et d'exercices, classés par panorama (9 à 16). Chaque document peut être ouvert ou téléchargé.

## Où ranger chaque document

Chaque panorama a quatre parties. Voici le dossier à utiliser (exemple avec le panorama 10) :

| Partie du site | Dossier |
|---|---|
| Cours | `documents/unite-10/cours/` |
| Exercices | `documents/unite-10/exercices/` |
| Évaluations formatives | `documents/unite-10/evaluations/formatives/` |
| Évaluation sommative | `documents/unite-10/evaluations/sommative/` |
| Corrigés des exercices | `documents/unite-10/corriges/exercices/` |
| Corrigés des évaluations | `documents/unite-10/corriges/evaluations/` |

Pour les autres panoramas, remplacer `unite-10` par `unite-9`, `unite-11`, etc.

## Ajouter un document

1. Ouvrir le bon dossier dans le dépôt GitHub.
2. Cliquer sur **Add file > Upload files**, glisser le PDF, puis **Commit changes**.
3. Attendre environ une minute : la liste se met à jour toute seule et le document apparaît sur le site.

Conseils :
- Pour garder l'ordre, numéroter les fichiers : `1 - Les tables de valeurs.pdf`. Le numéro suivi d'un tiret n'est pas affiché sur le site.
- Éviter les caractères `#`, `?` et `%` dans les noms de fichiers.
- Un fichier ne doit pas dépasser 100 Mo. Les PDF sont recommandés.
- Pour retirer un document : ouvrir le fichier sur GitHub, cliquer sur la corbeille, puis **Commit changes**.
- Tout ce qui est dans `documents/` est public.

### Le corrigé de l'évaluation sommative

Ne pas mettre ce corrigé dans `corriges/evaluations/` avant que tous les élèves aient passé l'évaluation : dès qu'il est déposé, il est visible. Le garder sur l'ordinateur, puis le déposer après l'évaluation.

## Mettre le site en ligne (une seule fois)

1. Créer un dépôt **public** sur GitHub.
2. Y envoyer tous les fichiers de ce dossier, avec `index.html` à la racine du dépôt.
3. Aller dans **Settings > Pages** et choisir **Deploy from a branch**, la branche `main` et le dossier `/ (root)`.

Si la liste des documents ne se met pas à jour : dans l'onglet **Actions**, ouvrir « Mettre à jour la liste des documents » puis **Run workflow**. En cas de croix rouge, vérifier **Settings > Actions > General > Workflow permissions** (choisir **Read and write permissions**).

## Modifier les titres ou les images

- Les titres et les images des panoramas sont dans `data.js`.
- Les images des boutons sont dans le dossier `images/` (`panorama9.png`, etc.).

## Contenu du dépôt

- `index.html`, `about.html`, `style.css`, `script.js` : le site.
- `data.js` : les panoramas, leurs titres et leurs images.
- `documents/` : les fichiers à télécharger.
- `documents.js` : la liste des fichiers, créée automatiquement (ne pas la modifier).
- `generer_liste.py` et `.github/` : la mise à jour automatique de la liste.

/*
  ============================================================
  LISTE DES UNITÉS
  ============================================================

  Les documents se déposent dans le dossier documents/ (voir LISEZMOI.md) :
  documents/unite-9/cours/  et  documents/unite-9/exercices/, etc.
  Ils apparaissent tout seuls sur le site, avec un bouton Télécharger.
  Ce fichier sert à nommer les unités.

  FACULTATIF : si une unité n'a aucun document dans documents/, on peut
  afficher à la place un dossier Google Drive. Pour relier un dossier Google Drive à une partie d'une unité :
  1. Dans Drive, clic droit sur le dossier > Partager > Copier le lien.
     Le lien ressemble à : https://drive.google.com/drive/folders/1AbC...xyz
  2. Collez le lien complet entre les guillemets (l'identifiant seul, 1AbC...xyz, marche aussi).
  3. Vérifiez dans Partager que les élèves ont bien accès au dossier.

  Chaque unité a deux parties :
    cours      = leçons, notes de cours, présentations
    exercices  = séries d'exercices (et leurs corrigés si vous le souhaitez)

  Une partie laissée vide ("") affiche « Documents à venir ».

  numero = numéro de l'unité (il sert aussi dans l'adresse de la page).
  Pour ajouter une unité, copiez une ligne et collez-la à la fin de la liste.
*/

const NIVEAUX = [
  {
    id: "s2",
    nom: "2e année du secondaire",
    court: "2e année",
    actif: true,
    unites: [
      { numero: 9,  titre: "Unité 9",  sousTitre: "Des tables de valeurs aux représentations graphiques", cours: "", exercices: "" },
      { numero: 10, titre: "Unité 10", sousTitre: "Des formules d’aire à l’algèbre",                      cours: "", exercices: "" },
      { numero: 11, titre: "Unité 11", sousTitre: "Des rapports aux figures semblables",                  cours: "", exercices: "" },
      { numero: 12, titre: "Unité 12", sousTitre: "Des polygones aux polyèdres",                          cours: "", exercices: "" },
      { numero: 13, titre: "Unité 13", sousTitre: "De l’inconnue à la résolution d’équations",            cours: "", exercices: "" },
      { numero: 14, titre: "Unité 14", sousTitre: "Du cercle aux corps ronds",                            cours: "", exercices: "" },
      { numero: 15, titre: "Unité 15", sousTitre: "De l’expérience aléatoire au jeu de hasard",           cours: "", exercices: "" },
      { numero: 16, titre: "Unité 16", sousTitre: "Des pourcentages pour les sondages",                   cours: "", exercices: "" }
    ]
  }

  /* Pour ajouter un autre niveau plus tard, ajoutez une virgule après l'accolade
     ci-dessus, puis copiez le bloc entier en changeant id, nom, court et unites. */
];

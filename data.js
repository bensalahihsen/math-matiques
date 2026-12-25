/*
  ============================================================
  LISTE DES PANORAMAS
  ============================================================
  Les documents restent dans le dossier documents/ (documents/unite-9/, etc.).
  Les images des boutons se placent dans le dossier images/ :
  images/panorama9.png, images/panorama10.png, etc.

  VIDÉOS YOUTUBE : ajouter à un panorama une liste « videos », dans l'ordre des leçons :
    videos: [
      { titre: "9.1 – La réduction d'une expression algébrique",
        lien: "https://youtu.be/XXXXXXXXXXX",
        description: "Termes semblables et réduction" },   // description : facultative
    ]
  Le lien peut être copié tel quel depuis YouTube. Dans YouTube Studio, la vidéo doit
  autoriser l'intégration ; « Non répertoriée » convient.
*/

const NIVEAUX = [
  {
    id: "s2",
    nom: "2e année du secondaire",
    court: "2e année",
    actif: true,
    unites: [
      { numero: 9,  titre: "Panorama 9",  image: "images/panorama9.png",  sousTitre: "Des tables de valeurs aux représentations graphiques", cours: "", exercices: "",
        videos: [
          { titre: "La réduction des termes semblables | Méthode facile et rapide (Mathématiques)", lien: "https://youtu.be/VSmhN96f9iw" },
          { titre: "Expression algébrique : Coefficient, variable, constante et termes | Cours facile", lien: "https://youtu.be/1V9RiQ3n2Uk" },
          { titre: "Table de valeurs : Variable indépendante et variable dépendante | Cours facile", lien: "https://youtu.be/r1-8m9eH6GI" },
          { titre: "Passer d'une table de valeurs à un graphique | Méthode étape par étape", lien: "https://youtu.be/vS3UZnh1KJc" },
          { titre: "Table de valeurs vers le graphique : Tutoriel complet et exemples pas à pas", lien: "https://youtu.be/auZTGcRxnjA" },
          { titre: "Passer d'un graphique à une table de valeurs | Méthode facile (Exemple concret)", lien: "https://youtu.be/RPIhFSaxYes" },
          { titre: "Trouver la règle d'une suite arithmétique | Méthode facile", lien: "https://youtu.be/fmWpUPC26fE" },
          { titre: "Règle d'une suite : Les erreurs à éviter absolument ! (Pièges fréquents)", lien: "https://youtu.be/Xdk3uZnTNIc" },
          { titre: "Types de variation : Même sens ou sens contraire ? | Cours facile + Exercices", lien: "https://youtu.be/VKDX8O87-ws" },
          { titre: "PEMDAS : La priorité des opérations | Méthode infaillible et pièges à éviter", lien: "https://youtu.be/gOfz8nFykec" },
          { titre: "Règle des signes (Multiplication et Division) | Méthode ultra facile !", lien: "https://youtu.be/xkZkDXuNYyw" }
        ] },
      { numero: 10, titre: "Panorama 10", image: "images/panorama10.png", sousTitre: "Des formules d’aire à l’algèbre",                      cours: "", exercices: "" },
      { numero: 11, titre: "Panorama 11", image: "images/panorama11.png", sousTitre: "Des rapports aux figures semblables",                  cours: "", exercices: "" },
      { numero: 12, titre: "Panorama 12", image: "images/panorama12.png", sousTitre: "Des polygones aux polyèdres",                          cours: "", exercices: "" },
      { numero: 13, titre: "Panorama 13", image: "images/panorama13.png", sousTitre: "De l’inconnue à la résolution d’équations",            cours: "", exercices: "" },
      { numero: 14, titre: "Panorama 14", image: "images/panorama14.png", sousTitre: "Du cercle aux corps ronds",                            cours: "", exercices: "" },
      { numero: 15, titre: "Panorama 15", image: "images/panorama15.png", sousTitre: "De l’expérience aléatoire au jeu de hasard",           cours: "", exercices: "" },
      { numero: 16, titre: "Panorama 16", image: "images/panorama16.png", sousTitre: "Des pourcentages pour les sondages",                   cours: "", exercices: "" }
    ]
  }
];

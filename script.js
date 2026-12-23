// Affichage du site. Le contenu se modifie dans data.js.

const TITRE_SITE = "Mathématiques – 2e année · Ihsèn Ben Salah";

const PARTIES = [
  { cle: "cours",       nom: "Cours",       detail: "Leçons et notes de cours" },
  { cle: "videos",      nom: "Vidéos",      detail: "Explications en vidéo" },
  { cle: "exercices",   nom: "Exercices",   detail: "Séries d'exercices" },
  { cle: "evaluations", nom: "Évaluations", detail: "Formatives et sommative" },
  { cle: "corriges",    nom: "Corrigés",    detail: "Solutions détaillées" }
];

// Titres des sous-dossiers (documents/unite-N/<partie>/<sous-dossier>/).
// Un sous-dossier qui n'est pas dans cette liste prend son nom de dossier comme titre.
const GROUPES = {
  formatives: "Évaluations formatives",
  sommative: "Évaluation sommative",
  exercices: "Exercices",
  evaluations: "Évaluations"
};

const app = document.getElementById("app");
const filAriane = document.getElementById("fil-ariane");

function esc(s) {
  return String(s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}

function niveauxActifs() {
  return NIVEAUX.filter(function (n) { return n.actif; });
}

function idDrive(valeur) {
  if (typeof valeur !== "string") { return ""; }
  var v = valeur.trim();
  var m = /\/folders\/([A-Za-z0-9_-]+)/.exec(v);
  if (m) { v = m[1]; }
  return /^[A-Za-z0-9_-]{10,}$/.test(v) ? v : "";
}

function docsDe(unite, cle) {
  var d = typeof DOCUMENTS !== "undefined" ? DOCUMENTS[String(unite.numero)] : null;
  return (d && d[cle]) || [];
}

function taille(octets) {
  if (!octets) { return ""; }
  if (octets < 1048576) { return Math.max(1, Math.round(octets / 1024)) + " Ko"; }
  return (octets / 1048576).toFixed(1).replace(".", ",") + " Mo";
}

function lienFichier(chemin) {
  return encodeURI(chemin).replace(/#/g, "%23").replace(/\?/g, "%3F");
}

function titreGroupe(g) {
  if (GROUPES[g]) { return GROUPES[g]; }
  var t = g.replace(/[-_]+/g, " ").trim();
  return t.charAt(0).toUpperCase() + t.slice(1);
}

// Affiche les documents d'une partie, avec un titre par sous-dossier s'il y en a.
function listeDocs(docs) {
  var ordre = [], parGroupe = {};
  docs.forEach(function (d) {
    var g = d.groupe || "";
    if (!parGroupe[g]) { parGroupe[g] = []; ordre.push(g); }
    parGroupe[g].push(d);
  });
  return ordre.map(function (g) {
    return (g ? '<h3 class="groupe-titre">' + esc(titreGroupe(g)) + "</h3>" : "") + listeSimple(parGroupe[g]);
  }).join("");
}

function listeSimple(docs) {
  return '<ul class="docs">' + docs.map(function (d) {
    var href = lienFichier(d.fichier);
    return '<li class="doc">' +
      '<span class="doc-type" aria-hidden="true">' + esc((d.type || "fichier").toUpperCase()) + "</span>" +
      '<span class="doc-nom">' + esc(d.nom) + (d.taille ? "<small>" + taille(d.taille) + "</small>" : "") + "</span>" +
      '<span class="doc-actions">' +
      '<a class="btn btn-sec" href="' + href + '" target="_blank" rel="noopener" aria-label="Ouvrir ' + esc(d.nom) + '">Ouvrir</a>' +
      '<a class="btn" href="' + href + '" download="' + esc(d.fichier.split("/").pop()) + '" aria-label="Télécharger ' + esc(d.nom) + '">Télécharger</a>' +
      "</span></li>";
  }).join("") + "</ul>";
}

function lienUnite(niveau, i) { return "#" + niveau.id + "/u" + niveau.unites[i].numero; }

function ariane(items) {
  filAriane.innerHTML = items.map(function (it, i) {
    return i === items.length - 1
      ? '<span aria-current="page">' + esc(it.texte) + "</span>"
      : '<a href="' + it.href + '">' + esc(it.texte) + "</a>";
  }).join('<span class="sep" aria-hidden="true">›</span>');
  filAriane.hidden = items.length < 2;
}

function vueNiveaux() {
  ariane([{ texte: "Niveaux" }]);
  document.title = TITRE_SITE;
  app.innerHTML =
    '<div class="intro"><h2>Niveaux</h2><p>Choisir un niveau pour voir ses panoramas.</p></div>' +
    '<div class="grille">' +
    niveauxActifs().map(function (n) {
      return '<a class="carte" href="#' + n.id + '"><span class="carte-titre">' + esc(n.court) + '</span>' +
        '<span class="carte-note">' + n.unites.length + " panoramas</span></a>";
    }).join("") + "</div>";
}

function vueNiveau(niveau, seul) {
  ariane(seul ? [{ texte: "Panoramas" }] : [{ texte: "Niveaux", href: "#" }, { texte: niveau.court }]);
  document.title = TITRE_SITE;
  app.innerHTML =
    '<div class="intro"><h2>' + esc(niveau.nom) + '</h2>' +
    "<p>Choisir un panorama pour accéder au cours, aux exercices, aux évaluations et aux corrigés.</p></div>" +
    '<div class="grille">' +
    niveau.unites.map(function (u, i) {
      var contenuTitre = u.image
        ? '<img class="carte-img" src="' + esc(u.image) + '" alt="' + esc(u.titre) + '" onerror="this.style.display=\'none\'; this.nextElementSibling.style.display=\'block\';">' +
          '<span class="carte-titre" style="display:none;">' + esc(u.titre) + "</span>"
        : '<span class="carte-titre">' + esc(u.titre) + "</span>";

      return '<a class="carte carte-panorama" href="' + lienUnite(niveau, i) + '">' +
        contenuTitre +
        (u.sousTitre ? '<span class="carte-note">' + esc(u.sousTitre) + "</span>" : "") +
        "</a>";
    }).join("") + "</div>";
}

// ---------- Vidéos YouTube ----------
// Accepte un lien YouTube de n'importe quel format (youtu.be, watch?v=, shorts, embed) ou l'identifiant seul.
function idYoutube(lien) {
  if (typeof lien !== "string") { return ""; }
  var v = lien.trim();
  var m = /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:[^#]*&)?v=|embed\/|shorts\/|live\/|v\/))([A-Za-z0-9_-]{11})/.exec(v);
  if (m) { v = m[1]; }
  return /^[A-Za-z0-9_-]{11}$/.test(v) ? v : "";
}

// Chaque carte montre d'abord l'image de la vidéo : le lecteur ne se charge qu'au clic.
function listeVideos(videos) {
  var cartes = videos.map(function (v) {
    var id = idYoutube(v.lien);
    if (!id) { return ""; }
    return '<li class="video">' +
      '<div class="video-cadre">' +
      '<button type="button" class="video-lancer" data-id="' + id + '" data-titre="' + esc(v.titre) +
      '" aria-label="Lire la vidéo : ' + esc(v.titre) + '">' +
      '<img src="https://i.ytimg.com/vi/' + id + '/hqdefault.jpg" alt="" loading="lazy">' +
      '<span class="video-play" aria-hidden="true"></span></button></div>' +
      '<div class="video-texte"><h3>' + esc(v.titre) + "</h3>" +
      (v.description ? "<p>" + esc(v.description) + "</p>" : "") +
      '<a href="https://www.youtube.com/watch?v=' + id + '" target="_blank" rel="noopener">Voir sur YouTube ↗</a></div></li>';
  }).join("");
  return cartes ? '<ul class="videos">' + cartes + "</ul>" : "";
}

function activerVideos() {
  app.querySelectorAll(".video-lancer").forEach(function (b) {
    b.addEventListener("click", function () {
      var cadre = b.parentNode;
      var f = document.createElement("iframe");
      f.src = "https://www.youtube-nocookie.com/embed/" + b.dataset.id + "?autoplay=1&rel=0";
      f.title = b.dataset.titre;
      f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
      f.allowFullscreen = true;
      cadre.innerHTML = "";
      cadre.appendChild(f);
    });
  });
}

function vueUnite(niveau, index, cleActive, seul) {
  var unite = niveau.unites[index];
  var partie = PARTIES.filter(function (p) { return p.cle === cleActive; })[0] || PARTIES[0];
  var base = lienUnite(niveau, index);
  var id = idDrive(unite[partie.cle]);

  ariane((seul
    ? [{ texte: "Panoramas", href: "#" }]
    : [{ texte: "Niveaux", href: "#" }, { texte: niveau.court, href: "#" + niveau.id }]
  ).concat([{ texte: unite.titre }]));
  document.title = unite.titre + " – " + partie.nom + " – " + TITRE_SITE;

  var onglets = PARTIES.map(function (p) {
    return '<a href="' + base + "/" + p.cle + '"' + (p.cle === partie.cle ? ' aria-current="page"' : "") + ">" +
      "<strong>" + p.nom + "</strong><span>" + p.detail + "</span></a>";
  }).join("");

  var contenu;
  var docs = docsDe(unite, partie.cle);
  if (partie.cle === "videos") {
    contenu = listeVideos(unite.videos || []) ||
      '<div class="vide"><h3>Vidéos à venir</h3><p>Les vidéos de ce panorama seront bientôt disponibles.</p></div>';
  } else if (docs.length) {
    contenu = listeDocs(docs);
  } else if (id) {
    contenu =
      '<iframe class="dossier" title="' + esc(partie.nom) + " : " + esc(unite.titre) + '" ' +
      'src="https://drive.google.com/embeddedfolderview?id=' + esc(id) + '#list" loading="lazy"></iframe>' +
      '<p class="hors-cadre"><a href="https://drive.google.com/drive/folders/' + esc(id) +
      '" target="_blank" rel="noopener">Ouvrir ce dossier dans Google Drive ↗</a></p>';
  } else {
    contenu = '<div class="vide"><h3>Documents à venir</h3><p>Les documents de cette partie seront bientôt disponibles.</p></div>';
  }

  app.innerHTML =
    '<div class="intro"><h2>' + esc(unite.titre) + "</h2>" +
    (unite.sousTitre ? "<p>" + esc(unite.sousTitre) + "</p>" : "") + "</div>" +
    '<nav class="onglets" aria-label="Parties du panorama">' + onglets + "</nav>" + contenu;
  activerVideos();
}

function route() {
  var parts = (location.hash || "").replace(/^#\/?/, "").split("/").filter(Boolean);
  var actifs = niveauxActifs();
  var seul = actifs.length === 1;
  var niveau = actifs.filter(function (n) { return n.id === parts[0]; })[0];

  if (!niveau) {
    if (seul) { vueNiveau(actifs[0], true); } else { vueNiveaux(); }
    return;
  }

  var m = /^u(\d+)$/.exec(parts[1] || "");
  var index = -1;
  if (m) {
    niveau.unites.forEach(function (u, i) { if (u.numero === parseInt(m[1], 10)) { index = i; } });
  }
  if (index >= 0) { vueUnite(niveau, index, parts[2], seul); }
  else { vueNiveau(niveau, seul); }
}

window.addEventListener("hashchange", function () { route(); window.scrollTo(0, 0); });
route();

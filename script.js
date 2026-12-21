// Affichage du site. Le contenu se modifie dans data.js.

const TITRE_SITE = "Mathématiques – 2e année · Ihsèn Ben Salah";

const PARTIES = [
  { cle: "cours",     nom: "Cours",     detail: "Leçons et notes de cours" },
  { cle: "exercices", nom: "Exercices", detail: "Séries d'exercices" }
];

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

// Accepte le lien complet d'un dossier Drive ou seulement son identifiant.
// Renvoie l'identifiant, ou "" si la valeur est vide ou invalide.
function idDrive(valeur) {
  if (typeof valeur !== "string") { return ""; }
  var v = valeur.trim();
  var m = /\/folders\/([A-Za-z0-9_-]+)/.exec(v);
  if (m) { v = m[1]; }
  return /^[A-Za-z0-9_-]{10,}$/.test(v) ? v : "";
}

// Documents déposés dans le dossier documents/ (liste créée dans documents.js).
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

function listeDocs(docs) {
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

// L'adresse d'une unité utilise son numéro : #s2/u10 pour l'unité 10.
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
    '<div class="intro"><h2>Niveaux</h2><p>Choisir un niveau pour voir ses unités.</p></div>' +
    '<div class="grille">' +
    niveauxActifs().map(function (n) {
      return '<a class="carte" href="#' + n.id + '"><span class="carte-titre">' + esc(n.court) + '</span>' +
        '<span class="carte-note">' + n.unites.length + " unités</span></a>";
    }).join("") + "</div>";
}

function vueNiveau(niveau, seul) {
  ariane(seul ? [{ texte: "Unités" }] : [{ texte: "Niveaux", href: "#" }, { texte: niveau.court }]);
  document.title = TITRE_SITE;
  app.innerHTML =
    '<div class="intro"><h2>' + esc(niveau.nom) + '</h2>' +
    "<p>Choisir une unité pour accéder au cours et aux exercices.</p></div>" +
    '<div class="grille">' +
    niveau.unites.map(function (u, i) {
      return '<a class="carte" href="' + lienUnite(niveau, i) + '"><span class="carte-titre">' + esc(u.titre) + "</span>" +
        (u.sousTitre ? '<span class="carte-note">' + esc(u.sousTitre) + "</span>" : "") + "</a>";
    }).join("") + "</div>";
}

function vueUnite(niveau, index, cleActive, seul) {
  var unite = niveau.unites[index];
  var partie = PARTIES.filter(function (p) { return p.cle === cleActive; })[0] || PARTIES[0];
  var base = lienUnite(niveau, index);
  var id = idDrive(unite[partie.cle]);

  ariane((seul
    ? [{ texte: "Unités", href: "#" }]
    : [{ texte: "Niveaux", href: "#" }, { texte: niveau.court, href: "#" + niveau.id }]
  ).concat([{ texte: unite.titre }]));
  document.title = unite.titre + " – " + partie.nom + " – " + TITRE_SITE;

  var onglets = PARTIES.map(function (p) {
    return '<a href="' + base + "/" + p.cle + '"' + (p.cle === partie.cle ? ' aria-current="page"' : "") + ">" +
      "<strong>" + p.nom + "</strong><span>" + p.detail + "</span></a>";
  }).join("");

  var contenu;
  var docs = docsDe(unite, partie.cle);
  if (docs.length) {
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
    '<nav class="onglets" aria-label="Parties de l\'unité">' + onglets + "</nav>" + contenu;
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

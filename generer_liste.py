#!/usr/bin/env python3
"""Crée le fichier documents.js à partir du contenu du dossier documents/.

Organisation attendue :
    documents/unite-9/cours/mon-fichier.pdf
    documents/unite-9/exercices/ma-serie.pdf
    documents/unite-9/evaluations/formatives/quiz.pdf
    documents/unite-9/evaluations/sommative/examen.pdf
    documents/unite-9/corriges/exercices/corrige-serie.pdf
    documents/unite-9/corriges/evaluations/corrige-examen.pdf

Dans chaque partie, les fichiers peuvent être rangés directement dans le dossier
ou dans des sous-dossiers (un seul niveau) : chaque sous-dossier devient un titre
dans la page du site.

Sur GitHub, ce script est lancé automatiquement à chaque ajout de fichier
(voir .github/workflows). On peut aussi le lancer soi-même : python generer_liste.py
"""
import json
import os
import re

RACINE = os.path.dirname(os.path.abspath(__file__))
DOSSIER = os.path.join(RACINE, "documents")
SORTIE = os.path.join(RACINE, "documents.js")
PARTIES = ("cours", "exercices", "evaluations", "corriges")
# Ordre d'affichage des sous-dossiers connus ; les autres suivent par ordre alphabétique.
ORDRE_GROUPES = ["exercices", "formatives", "evaluations", "sommative"]


def cle_tri(nom):
    """Tri naturel : 2 - x passe avant 10 - x."""
    return [int(t) if t.isdigit() else t.lower() for t in re.split(r"(\d+)", nom)]


def cle_groupe(nom):
    rang = ORDRE_GROUPES.index(nom) if nom in ORDRE_GROUPES else len(ORDRE_GROUPES)
    return (rang, cle_tri(nom))


def nom_affiche(fichier):
    """Nom lisible : retire l'extension, le numéro d'ordre du début et les _."""
    base = os.path.splitext(fichier)[0]
    # Retire un numéro d'ordre suivi de « - », « _ », « ) » ou « . » (« 1 - Intro », « 2. Intro »),
    # mais garde « 9.1 La réduction » tel quel.
    propre = re.sub(r"^\s*\d+\s*[-–_)]\s*|^\s*\d+\.\s+", "", base).replace("_", " ").strip(" .")
    return propre or base


def entree(nom_unite, partie, groupe, f, chemin):
    morceaux = ["documents", nom_unite, partie] + ([groupe] if groupe else []) + [f]
    if re.search(r"[#?%]", f):
        print("Attention : le nom « %s » contient # ? ou %% ; le renommer pour un téléchargement correct." % f)
    e = {
        "nom": nom_affiche(f),
        "fichier": "/".join(morceaux),
        "taille": os.path.getsize(chemin),
        "type": os.path.splitext(f)[1].lstrip(".").lower(),
    }
    if groupe:
        e["groupe"] = groupe
    return e


def fichiers_du_dossier(chemin):
    return [f for f in sorted(os.listdir(chemin), key=cle_tri)
            if not f.startswith(".") and os.path.isfile(os.path.join(chemin, f))]


def sous_dossiers(chemin):
    return sorted([d for d in os.listdir(chemin)
                   if not d.startswith(".") and os.path.isdir(os.path.join(chemin, d))], key=cle_groupe)


def lister():
    resultat = {}
    if not os.path.isdir(DOSSIER):
        return resultat
    for nom_unite in sorted(os.listdir(DOSSIER), key=cle_tri):
        m = re.fullmatch(r"unite-(\d+)", nom_unite)
        chemin_unite = os.path.join(DOSSIER, nom_unite)
        if not m or not os.path.isdir(chemin_unite):
            continue
        numero = str(int(m.group(1)))
        for partie in PARTIES:
            chemin_partie = os.path.join(chemin_unite, partie)
            if not os.path.isdir(chemin_partie):
                continue
            liste = [entree(nom_unite, partie, "", f, os.path.join(chemin_partie, f))
                     for f in fichiers_du_dossier(chemin_partie)]
            for g in sous_dossiers(chemin_partie):
                chemin_g = os.path.join(chemin_partie, g)
                liste += [entree(nom_unite, partie, g, f, os.path.join(chemin_g, f))
                          for f in fichiers_du_dossier(chemin_g)]
            if liste:
                resultat.setdefault(numero, {})[partie] = liste
    return resultat


def main():
    donnees = lister()
    contenu = (
        "// Fichier généré automatiquement par generer_liste.py. Ne pas le modifier à la main.\n"
        "const DOCUMENTS = " + json.dumps(donnees, ensure_ascii=False, indent=1) + ";\n"
    )
    with open(SORTIE, "w", encoding="utf-8", newline="\n") as f:
        f.write(contenu)
    total = sum(len(v) for u in donnees.values() for v in u.values())
    print("documents.js mis à jour : %d document(s)." % total)


if __name__ == "__main__":
    main()

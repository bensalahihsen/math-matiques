#!/usr/bin/env python3
"""Crée le fichier documents.js à partir du contenu du dossier documents/.

Organisation attendue :
    documents/unite-9/cours/mon-fichier.pdf
    documents/unite-9/exercices/ma-serie.pdf
    documents/unite-10/cours/...

Sur GitHub, ce script est lancé automatiquement à chaque ajout de fichier
(voir .github/workflows). On peut aussi le lancer soi-même : python generer_liste.py
"""
import json
import os
import re

RACINE = os.path.dirname(os.path.abspath(__file__))
DOSSIER = os.path.join(RACINE, "documents")
SORTIE = os.path.join(RACINE, "documents.js")
PARTIES = ("cours", "exercices")


def cle_tri(nom):
    """Tri naturel : 2 - x passe avant 10 - x."""
    return [int(t) if t.isdigit() else t.lower() for t in re.split(r"(\d+)", nom)]


def nom_affiche(fichier):
    """Nom lisible : retire l'extension, le numéro d'ordre du début et les _."""
    base = os.path.splitext(fichier)[0]
    # Retire un numéro d'ordre suivi de « - », « _ », « ) » ou « . » (« 1 - Intro », « 2. Intro »),
    # mais garde « 9.1 La réduction » tel quel.
    propre = re.sub(r"^\s*\d+\s*[-–_)]\s*|^\s*\d+\.\s+", "", base).replace("_", " ").strip()
    return propre or base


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
            fichiers = []
            for f in sorted(os.listdir(chemin_partie), key=cle_tri):
                chemin = os.path.join(chemin_partie, f)
                if f.startswith(".") or not os.path.isfile(chemin):
                    continue
                if re.search(r"[#?%]", f):
                    print("Attention : le nom « %s » contient # ? ou %% ; le renommer pour un téléchargement correct." % f)
                fichiers.append({
                    "nom": nom_affiche(f),
                    "fichier": "documents/%s/%s/%s" % (nom_unite, partie, f),
                    "taille": os.path.getsize(chemin),
                    "type": os.path.splitext(f)[1].lstrip(".").lower(),
                })
            if fichiers:
                resultat.setdefault(numero, {})[partie] = fichiers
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

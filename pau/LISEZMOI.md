# Carte des associations de Pau (prototype)

Carte interactive des associations et établissements associatifs ouverts à Pau, classés par domaine et sous-thème.

Adresse : `analscopie.github.io/civipedia-territoires/pau/`

## Fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | Page : carte (Leaflet), regroupement des points, filtres par domaine, sous-thème et type, recherche, fiches. Elle ne contient aucune donnée, sauf les chiffres INSEE sur l'emploi. |
| `donnees.json` | Projection publique : `taxo` (sous-thèmes et domaines) et `points` (un lieu par ligne). |

Champs d'un point : nom, sigle, index du sous-thème dans `taxo`, type (0 association, 1 établissement), latitude, longitude, adresse, numéro RNA, année de création, SIREN.

## Origine des données

- API Recherche d'entreprises (data.gouv.fr, répertoires Sirene et RNA), import du 03/12/2026, filtre `code_commune=64445` et `est_association=true`.
- On garde l'établissement situé à Pau, et non le siège quand celui-ci est ailleurs. Les établissements fermés et les structures non diffusibles sont exclus.
- Le thème est attribué automatiquement : code d'activité (NAF) quand il est précis, sinon mots du nom. Les lieux dont le thème reste « À vérifier » ne sont pas publiés.
- Aucune adresse électronique, aucun téléphone, aucun nom de personne privée, aucun identifiant interne.
- Chômage et inactivité des 15-64 ans : INSEE, recensement 2023 (tableaux EMP T1 et T4, commune 64445), écrits directement dans `index.html`.

Les données de travail (classement, vérifications) restent dans le tableur privé MACECOTE_PAU (onglets `15_ASSOCIATIONS_API` et `01_REFERENTIEL`).

## Fond de carte

Plan IGN de la Géoplateforme (gratuit, sans clé, couleurs adoucies) par défaut ; plan OpenStreetMap et photographies aériennes IGN au choix. Si le Plan IGN ne charge pas, la carte passe sur OpenStreetMap.

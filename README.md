# Code Hub

Mon programme d'informatique pour préparer une **L2 ou L3 informatique** : une mission courte chaque jour, des révisions espacées, des leçons avec du vrai code Python exécuté dans la page, et un petit projet le dimanche.

- **Site** : https://ibrahima-toybou.github.io/code-hub/
- **Version Claude** (sauvegarde sur le compte, progression lisible par Claude) : https://claude.ai/artifact/MXZMfVkLGEfScx2cqQqoQd

## Comment ça marche

- **Mission du jour** (10, 15 ou 20 minutes) : quelques cartes de révision, puis une leçon (cours court, exemple, pièges, exercices).
- **Code Python dans le navigateur** grâce à [Skulpt](https://skulpt.org) : chaque exercice de code est vérifié par des tests. L'indice apparaît après un échec, la solution après deux.
- **Révisions espacées** : une carte revient après 1, 2, 4, 8, 16, 32 puis 64 jours. Chaque réponse est suivie d’une explication, d’un petit cours (« Voir plus ») et d’exemples quand on répond « Raté » ou « Difficile ».
- **Série de jours** avec un **joker par semaine**, et les révisions seules suffisent à garder la série.
- **Projets du dimanche** (≈ 30 min), **missions pratiques** sur Linux, **circuit** de progression, **feuille de route L2/L3** et **jalons**.
- **Matières** : Python, maths pour l’informatique, fonctionnement de l’ordinateur, Linux, réseaux, bases de données, cybersécurité.
- **Cybersécurité** : un flash chaque jour : 3 questions à réfléchir d’abord, puis une petite leçon avec un exemple pour chacune, et deux séances TryHackMe par semaine (jours réglables) avec un journal pour les dossiers et les entretiens.

Le site s'installe sur l'écran d'accueil du téléphone (« Ajouter à l'écran d'accueil ») et fonctionne hors connexion après la première visite, Python compris. La progression est gardée dans le navigateur de chaque appareil ; le **code de progression** (Réglages) permet de la transférer d'un appareil à l'autre ou de l'envoyer à Claude pour faire le point.

## Structure

| Chemin | Rôle |
|---|---|
| `index.html`, `sw.js`, `manifest.webmanifest`, icônes | Le site publié (fichiers générés) |
| `source/content.js` | Le contenu : leçons, projets, cartes, feuille de route |
| `source/cyber.js` | La cybersécurité : flashs de culture quotidiens et séances TryHackMe |
| `source/explain.js` | Les explications des cartes : explication, exemples et petit cours |
| `source/app.js`, `source/shell.html` | L'application : interface, styles, moteur |
| `source/build.js` | Génère le site (ou la version artefact avec `--artifact`) |
| `source/verify.js` | Vérifie que chaque solution passe ses tests avec Python |
| `source/icons/` | Icône et script de génération des PNG |

## Mettre à jour

```bash
node source/verify.js                    # contrôle du contenu (nécessite python3)
node source/build.js                     # régénère le site
node source/build.js --artifact out.html # version artefact Claude
```

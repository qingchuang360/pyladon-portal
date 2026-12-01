# pyladon-portal

[English](README.md) · [简体中文](README.zh-CN.md) · **Français** · [Español](README.es.md)

Le site de [pyladon.com](https://pyladon.com). Entièrement statique : trois pages,
une feuille de style, un script. Aucune étape de build, aucun CDN, aucun traceur —
ouvrir `index.html` depuis le disque suffit à afficher le site complet.

> **Note sur le nom.** Le dépôt avait été demandé sous `pyladon-protal` ; il est créé
> sous **`pyladon-portal`** (orthographe correcte). Rien dans le site ne dépend de ce
> nom : renommer le dossier et le dépôt distant suffit si vous préférez `protal`.

## Pages

| Fichier | Contenu |
|---|---|
| `index.html` | Accueil : positionnement, les deux gammes, six capacités, le modèle à trois verdicts, la mécanique en trois étapes, l'analyse comportementale, les tarifs, la FAQ |
| `guard.html` | Produit gratuit **Pyladon Guard** : périmètre de surveillance, 20 contrôles d'environnement en cinq groupes, méthode des jetons et des rythmes, exécution, ce qu'il ne fait pas |
| `airlock.html` | Produit payant **Pyladon Airlock** : pourquoi un vrai isolement est nécessaire, quatre points de conception, comparaison avec Guard, cas d'usage, demande de bêta |

## Aperçu local

```bash
cd pyladon-portal
python -m http.server 8400 --bind 127.0.0.1
# ouvrir http://127.0.0.1:8400
```

Si le navigateur affiche encore l'ancien style après une modification, c'est le cache :
rechargez avec `Ctrl+F5`. Le script de capture désactive explicitement le cache
(`Network.setCacheDisabled`), il n'est donc jamais concerné.

## Déploiement

N'importe quel hébergement statique ; ce dossier est la racine du site :

- **Cloudflare Pages / Vercel / Netlify** — commande de build vide, dossier de sortie `.`
- **Nginx** — `root /var/www/pyladon-portal;` et `Cache-Control: no-cache` pour les `.html`
- **Domaine** — `pyladon.com`, avec `www` en redirection 301 vers le domaine nu

Les images de `assets/img/` sont de vraies captures (PNG) ; celle de la page d'accueil
pèse environ 380 Ko. Convertissez-les en WebP et remplacez le `<img src>` si le premier
affichage compte — aucune modification CSS n'est nécessaire.

## Choix de conception

- Toutes les couleurs sont définies dans `:root`, en haut de `assets/style.css`, et
  partagées avec le client de bureau : marque `#e85d75`, fond `#f5f6f8`, encre
  `#16181d`, bordure `#e6e8ec`
- Pas de Google Fonts : la pile commence par `system-ui`, se termine sur Segoe UI pour
  le latin et Microsoft YaHei pour le chinois
- Icônes en SVG inline (épaisseur 1,8–1,9), aucune police d'icônes
- **Chaque `<img>` doit avoir `height:auto`.** Avec des attributs `width`/`height` et une
  règle CSS qui ne fixe que `width:100%`, le navigateur étire l'image en bande verticale.
  Nous nous sommes fait piéger une fois
- Les pages produit ne doivent pas être un mur de captures. Aujourd'hui l'accueil utilise
  les captures « contrôle d'environnement » et « comportement », tandis que `guard.html`
  utilise celle de la surveillance en direct, légendée « aucune interception sans proxy »

## Les trois dépôts

| Dépôt | Produit | Remarques |
|---|---|---|
| `pyladon-guard` | Client gratuit | Python + coque Electron ; source des captures utilisées ici |
| `pyladon-airlock` | Produit payant | Isolation par machine virtuelle, bêta privée |
| `pyladon-portal` | Site web | Ce dépôt ; aucune dépendance de code avec les deux autres |

Les liens de téléchargement pointent vers `github.com/qingchuang360/pyladon-guard/releases/latest`.
L'entrée de la bêta Airlock est `mailto:airlock@pyladon.com` ; remplacez le bouton dans
`airlock.html#apply` pour brancher un vrai formulaire.

## Mettre à jour les captures

Après une modification de l'interface du client, refaites les captures et copiez-les
dans `assets/img/` :

```bash
# depuis le dossier pyladon-guard, client lancé
node scripts/shot_page.js "http://127.0.0.1:9939/_pyladon/app?t=<token>&still=1#/overview" \
  "../pyladon-portal/assets/img/app-overview.png" "" 1440 1000
```

`docs/shots/` ne contient que les captures de recette ; il n'est pas déployé.

## Licence

Contenu du site © 2026 Pyladon. Les captures montrent l'interface du client Pyladon.

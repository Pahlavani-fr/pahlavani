# pahlavani.fr

Site statique de la Fédération de Pahlavani en France, hébergé sur GitHub Pages.

## Contenu
- `index.html` — accueil
- `la-lutte.html` — origines, zourkhaneh, règles
- `competitions.html` — palmarès
- `contact.html` — coordonnées + formulaire (ouvre la messagerie, aucune donnée stockée)
- `mentions-legales.html`, `404.html`
- `assets/` — style, script, favicon
- `CNAME` (www.pahlavani.fr), `sitemap.xml`, `robots.txt`

## Mise en ligne
1. Créer un dépôt GitHub (ex. `pahlavani`) et y déposer tous ces fichiers à la racine.
2. Settings → Pages → Source : branche `main`, dossier `/ (root)`.
3. Custom domain : `www.pahlavani.fr` → cocher « Enforce HTTPS » une fois le certificat émis.
4. Chez IONOS (DNS du domaine) :
   - `www` : enregistrement **CNAME** → `<compte>.github.io`
   - domaine nu `pahlavani.fr` : 4 enregistrements **A** → 185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
   - supprimer l'ancienne redirection/frame vers Wix.

## Photos
Les photos sont pour l'instant chargées depuis le CDN Wix (static.wixstatic.com).
Avant de fermer le site Wix, les rapatrier dans un dossier `img/` du dépôt et remplacer les URL.

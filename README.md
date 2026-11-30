# ELIOSCOTT – boutique de vêtements en ligne

Site statique (HTML/CSS/JS, sans build) prêt pour GitHub Pages.

## Structure
```
index.html  services.html  femmes.html  hommes.html
disponible.html  apropos.html  contact.html  404.html
css/style.css   js/main.js   img/
```

## Images à placer dans `img/` (noms exacts, majuscules comprises)
`NEW LOGO.png`, `mai.jpg`, `vf.jpg`, `vh.jpg`, `aut.jpg`,
`photo-fem.jpg`, `photo-fem1.jpg`, `photo-fem2.jpg`, `Photo-hom.jpg`,
`img1.jpg`, `img2.jpg`, `img3.jpg`, `img4.jpg`

> GitHub Pages distingue majuscules et minuscules : `Photo-hom.jpg` ≠ `photo-hom.jpg`.

## Mise en ligne
```bash
git init && git add . && git commit -m "Site ELIOSCOTT"
git branch -M main
git remote add origin https://github.com/<utilisateur>/<depot>.git
git push -u origin main
```
Puis GitHub → Settings → Pages → Source : `main` / `(root)`.
Le site sera sur `https://<utilisateur>.github.io/<depot>/`.

## Modifier
- Commandes et formulaire passent par WhatsApp (+225 05 03 71 08 39) : à changer dans `js/main.js` et dans les liens `wa.me` des pages.

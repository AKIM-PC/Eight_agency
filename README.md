# Mosaik

Site média statique : HTML, CSS et JavaScript purs, sans npm ni étape de build. Hébergé sur Cloudflare Pages, administré avec Sveltia CMS.

## 1. Première mise en ligne

1. Sur GitHub, créer un dépôt vide nommé `mosaik` (sans README ni .gitignore).
2. Dans VS Code, ouvrir un terminal dans le dossier `mozaik` et exécuter :

```bash
git init
git add .
git commit -m "Premier commit"
git branch -M main
git remote add origin https://github.com/VOTRE-COMPTE/mosaik.git
git push -u origin main
```

3. Dans Cloudflare : Workers & Pages → Create → Pages → Connect to Git → choisir le dépôt.
4. Réglages de build : Framework preset **None**, Build command **vide**, Build output directory **/**.
5. Déployer. Chaque `git push` met le site à jour automatiquement.

Remplacer ensuite `VOTRE-COMPTE/mosaik` et l'URL du site dans `admin/config.yml`.

## 2. Travailler en local

- Ne pas ouvrir `index.html` par double-clic : le site lit des fichiers JSON et doit passer par un serveur local.
- Dans VS Code, installer l'extension **Live Server** (proposée automatiquement), puis cliquer sur **Go Live** en bas à droite. Ou, dans un terminal : `python -m http.server 5500` (sous Windows : `py -m http.server 5500`), puis ouvrir `http://localhost:5500`.
- Avant chaque session d'écriture, lancer `git pull`. Le CMS publie aussi dans le dépôt : deux versions modifiées en parallèle provoquent des conflits.
- Pour publier : `git add .`, `git commit -m "Nouvel article"`, `git push`.

## 3. Écrire un article ou une vidéo à la main

Les contenus sont dans `content/articles.json` et `content/videos.json`. Pour ajouter un article, copier ce modèle dans la liste `items`, en séparant chaque objet par une virgule :

```json
{
  "id": "mon-article",
  "title": "Titre de l'article",
  "category": "m-people",
  "date": "2026-11-28",
  "author": "Rédaction Mosaik",
  "image": "",
  "excerpt": "Chapô en une ou deux phrases.",
  "body": "Premier paragraphe.\n\nDeuxième paragraphe.",
  "tags": ["mot-clé"],
  "featured": false
}
```

Règles :

- `id` doit être unique, sans espaces ni accents. Il sert dans l'adresse de la page.
- `category` doit être exactement une de ces valeurs : `m-people`, `m-musik`, `m-buzz`, `m-actualites`, `m-style`, `m-screen`, `m-culture`, `m-interview`, `m-magazine`.
- Dans `body`, un paragraphe se sépare par `\n\n`. Utiliser « » plutôt que des guillemets droits, sinon écrire `\"`.
- `image` peut rester vide, un visuel de remplacement s'affiche alors. Pour une image ajoutée à la main, la déposer dans `uploads/` et écrire `/uploads/nom-du-fichier.jpg`.
- Une vidéo s'ajoute de la même façon dans `content/videos.json`, avec `video_url` (lien YouTube non répertorié, ou lien direct `.mp4` / `.mp3`) à la place de `body`.
- Le JSON est strict : une virgule oubliée ou en trop empêche tout le site de charger.

## 4. Administration (Sveltia CMS)

- Accès : `https://votre-site/admin/`
- Connexion avec un compte GitHub. Sveltia a besoin d'un petit service d'authentification OAuth : suivre la documentation officielle de Sveltia CMS (service « Sveltia CMS Authenticator », gratuit sur Cloudflare Workers). Renseigner son URL dans `admin/config.yml` (`base_url`).
- Créer une OAuth App dans GitHub (Settings → Developer settings → OAuth Apps) avec la callback URL indiquée par ce service.

### Changer le mot de passe

Il n'existe pas de mot de passe propre à Mosaik : la connexion passe par le compte GitHub. Pour le changer : GitHub → Settings → Password. Activer aussi la double authentification.

## 5. Gérer le contenu

- **Articles** : collection « Articles ». Une ligne vide dans le texte crée un nouveau paragraphe.
- **Vidéos et podcasts** : héberger la vidéo sur YouTube en mode **non répertorié** (YouTube Studio → Visibilité), puis coller le lien dans « Lien de la vidéo ou du podcast ». Un lien direct `.mp4` ou `.mp3` fonctionne aussi, mais évite-le pour les fichiers lourds. Ne jamais stocker les fichiers vidéo dans le dépôt.
- **Images** : téléversées depuis le CMS, elles sont rangées dans `uploads/`.
- **À la une** : cocher « À la une » sur un article l'affiche dans le carrousel de l'accueil (5 maximum).
- **Météo** : ville, latitude et longitude se modifient dans « Paramètres du site » (ou dans `content/site.json`). Données Open-Meteo, sans clé, réservées à un usage non commercial.

## 6. Points d'attention

- Le contenu de démonstration est fictif. Les vidéos n'ont pas encore de lien et affichent un visuel de remplacement.
- Les rubriques sont définies à deux endroits : `CATEGORIES` dans `js/app.js` et les options « Rubrique » dans `admin/config.yml`. Si tu ajoutes ou renommes une rubrique, modifie les deux.
- Le lecteur YouTube peut afficher sa propre publicité. Le site ne contrôle pas ce point.
- La publication passe directement sur `main`. Pour exiger une validation avant publication, il faudra activer le workflow éditorial de Sveltia et une protection de branche.
- **Logo** : déposer le fichier dans `assets/logo-blanc.png` (version blanche sur fond transparent, affichée à 36 px de haut dans l'en-tête, le menu et le pied de page). Tant qu'il est absent, le mot « Mosaik » s'affiche à la place. L'icône de l'onglet du navigateur est `assets/favicon.png` (le même logo sur fond sombre) : remplacer ce fichier suffit.
- **Pages légales** : `confidentialite.html`, `cookies.html`, `services.html` et `contact.html` sont des modèles. Les faire relire et compléter avant la mise en ligne (adresse e-mail, services réels, texte juridique).
- **Administration** : le lien n'apparaît plus sur le site. L'interface reste accessible à l'adresse `/admin/`.
- **Icônes** : elles sont en trait fin, au style Lucide. Les rubriques se règlent dans `CAT_ICON`, en haut de `js/app.js` ; les tracés sont dans `LUCIDE`, juste au-dessus. Les réseaux sociaux ont leurs propres tracés, dans `SOCIAL`.
- **Accueil** : le carrousel du haut affiche les contenus cochés « À la une » (3 affichés). L'encart « Magazine du mois » affiche le contenu coché dans ce champ ; sans coche, c'est le plus récent de la rubrique Magazine.
- **Rubriques** : chaque panneau affiche le contenu « À la une » de sa rubrique, sinon le plus récent. Un clic ouvre le panneau.
- **Photos** : chaque article et vidéo a son image (« Image d'illustration ») dans l'admin. Elle sert au carrousel, aux panneaux de rubrique, à l'encart et aux listes.
- **Réseaux sociaux** : Instagram, Facebook, TikTok et YouTube se renseignent dans « Paramètres du site », avec le lien complet. Sans lien, le nom apparaît en grisé.
- **Menu** : le logo est à gauche, le bouton Menu à droite. Il ouvre les neuf rubriques et les autres pages. La touche Échap le ferme.
- **Mosaïque** : chaque vignette est découpée en tuiles, comme le logo. Le motif reste le même pour un contenu donné et les joints prennent la couleur du logo au survol.
- **Animations** : apparition au défilement, compteurs animés et bande des partenaires qui défile. Elles sont désactivées si le téléphone demande moins d'animations.

## 7. Services, réalisations, partenaires et newsletter

- **Nos services** (`content/services.json`, collection « Nos services ») : titre, icône (nom d'une icône Lucide : `newspaper`, `clapperboard`, `ticket`, `mic`, `music`, `user`, `palette`, `shirt`, `flame`, `sparkles`), description. Un nom inconnu affiche une étoile. Pour une autre icône, copier son tracé depuis lucide.dev dans `LUCIDE` (js/app.js). Quatre s'affichent à l'accueil, la liste complète est sur `services.html`.
- **Nos réalisations** (`content/realisations.json`, collection « Nos réalisations ») : titre, client, date, image, description et lien facultatif. Trois s'affichent à l'accueil, la liste complète est sur `realisations.html`. Un lien renseigné ouvre la réalisation dans un nouvel onglet.
- **Nos partenaires** (`content/partenaires.json`, collection « Nos partenaires ») : nom, logo et site. Ils défilent sur l'accueil. Sans logo, le nom s'affiche à la place.
- **Newsletter** : le formulaire envoie l'adresse au lien d'inscription de votre outil d'envoi (Brevo, Mailchimp, Buttondown…). Renseigner ce lien dans « Paramètres du site ». Tant qu'il est vide, le site affiche « Les inscriptions ouvriront très bientôt ». Nommer l'outil d'envoi dans la politique de confidentialité.
- Une section de l'accueil se masque toute seule si sa liste est vide.
- Les données de démonstration des services, réalisations et partenaires sont fictives : remplacer les noms et les images avant la mise en ligne. Les images de réalisation sont des visuels de test.

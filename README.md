# Révision CACES R489

App statique (HTML/CSS/JS). Aucun backend : les sessions sont enregistrées dans le navigateur (localStorage).
Installable sur téléphone (PWA) et utilisable hors ligne.

## Déploiement sur caces.feret-erwann.fr (Nginx)

1. DNS : ajouter un enregistrement `A` `caces` → IP du VPS.
2. Copier les fichiers :
   ```bash
   sudo mkdir -p /var/www/caces
   sudo unzip caces-r489.zip -d /var/www/caces
   sudo chown -R www-data:www-data /var/www/caces
   ```
3. `/etc/nginx/sites-available/caces.feret-erwann.fr` :
   ```nginx
   server {
       listen 80;
       server_name caces.feret-erwann.fr;
       root /var/www/caces;
       index index.html;

       location / { try_files $uri $uri/ /index.html; }
       location = /sw.js { add_header Cache-Control "no-cache"; }
       location ~* \.webmanifest$ { types { application/manifest+json webmanifest; } }
   }
   ```
4. Activer + HTTPS (obligatoire pour l'installation sur téléphone et le mode hors ligne) :
   ```bash
   sudo ln -s /etc/nginx/sites-available/caces.feret-erwann.fr /etc/nginx/sites-enabled/
   sudo nginx -t && sudo systemctl reload nginx
   sudo certbot --nginx -d caces.feret-erwann.fr
   ```

## Installer sur le téléphone
- Android (Chrome) : menu ⋮ → « Ajouter à l'écran d'accueil ».
- iPhone (Safari) : bouton Partager → « Sur l'écran d'accueil ».

## Contenu
- `questions.js` : liste des CACES (sélecteur), thèmes et tronc commun R489.
- `questions-r489-cat3.js` : module catégorie 3, chariots frontaux en porte-à-faux ≤ 6 t, plus les notions de physique et abaques (rattachées au tronc commun).
- `learn.js` : onglet « Apprendre », fiches pratiques cat. 3 (anatomie avec schéma, poste de conduite, prise de poste,
  réflexes de conduite, prise/dépose de palette, fin de poste, mises en situation). Checklists cochables, sauvegardées.
- Tronc commun : 223 questions · Spécifiques cat. 3 : 61 · Session « Catégorie 3 » : 284 questions.
- Couverture des 8 thèmes théoriques du programme R489 : connaissances générales et dispositif CACES, technologie, catégories,
  physique, stabilité, risques, exploitation, vérifications d'usage (prise et fin de poste).

## Design
- Mobile first : navigation par barre en bas (Accueil · Apprendre · Progrès), cadre « téléphone » centré sur grand écran.
- Palette : pêche, orange `#F9A26C`, lavande `#8C89E4`, anthracite `#2F3036` (variables CSS en tête de `styles.css`).
- Police Urbanist embarquée dans `fonts/` (licence SIL OFL, voir `fonts/OFL-LICENSE.txt`) : fonctionne hors ligne.

## Mettre à jour
- Tronc commun : ajouter des questions **à la fin** du tableau dans `questions.js`, avec un `id` fixe (`tc-018`, `tc-019`…).
  Les 183 premières questions, sans `id`, sont identifiées par leur position : ne pas les déplacer.
- Nouvelle catégorie : créer `questions-r489-catX.js` sur le modèle du module cat. 3 (ids fixes `cX-001`… et `c: ["X"]`),
  l'ajouter dans `index.html` et `sw.js`, puis passer `ready: true` dans la liste `CACES` de `questions.js`.
- Incrémenter `VERSION` dans `sw.js` pour forcer le rafraîchissement du cache.

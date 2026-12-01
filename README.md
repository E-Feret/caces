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
- `questions.js` : liste des CACES (sélecteur), thèmes et tronc commun R489 (183 questions).
- `questions-r489-cat3.js` : module catégorie 3, chariots frontaux en porte-à-faux ≤ 6 t (84 questions, dont abaques et calculs).
  Une session « Catégorie 3 » pioche dans le tronc commun et dans ce module (267 questions).

## Mettre à jour
- Tronc commun : ajouter des questions **à la fin** du tableau dans `questions.js` (l'identifiant d'une question = sa position).
- Nouvelle catégorie : créer `questions-r489-catX.js` sur le modèle du module cat. 3 (ids fixes `cX-001`… et `c: ["X"]`),
  l'ajouter dans `index.html` et `sw.js`, puis passer `ready: true` dans la liste `CACES` de `questions.js`.
- Incrémenter `VERSION` dans `sw.js` pour forcer le rafraîchissement du cache.

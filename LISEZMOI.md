# La Gazette de la cantine

Site de la gazette du restaurant scolaire de Teillé, destiné aux parents.

## Publier un numéro (sans code)

1. Ouvrir l’adresse du site suivie de `/admin/`.
2. Se connecter avec le jeton d’accès GitHub.
3. Cliquer sur « Numéros », puis créer un nouveau numéro.
4. Remplir les rubriques. Une rubrique laissée vide n’apparaît pas sur le site.
5. Enregistrer. Le site se met à jour tout seul en 1 à 2 minutes.

La page d’accueil affiche toujours le numéro le plus récent. Les anciens restent dans « Tous les numéros ».

## Règles à respecter

- pas de visage d’enfant sans autorisation écrite des parents ;
- remplir la description de chaque photo, pour les personnes malvoyantes ;
- les vidéos s’hébergent sur YouTube ou PeerTube : on colle seulement le lien ;
- les sondages se font avec un formulaire externe : on colle seulement le lien.

## Pour la personne qui maintient le site

- générateur : Eleventy 3 (`npm install`, puis `npm start` pour un aperçu local) ;
- espace d’administration : Sveltia CMS, réglé dans `src/admin/config.yml` ;
- mise en ligne : GitHub Pages, par le fichier `.github/workflows/deploy.yml` ;
- polices : Grandstander et Andika, hébergées sur le site (licence SIL Open Font License), sans appel à Google.

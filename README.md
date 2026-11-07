# Matt — Un espace à moi

Un site personnel en français, responsive, avec une direction éditoriale crème, encre et corail. HTML, CSS et JavaScript natifs : aucune dépendance à installer, aucune police distante, aucun service de suivi.

## Lancer

Prérequis : Node.js 22 ou supérieur. Depuis ce dossier :

```sh
npm run dev
```

Ouvrir <http://127.0.0.1:4321>. Le serveur reste sur la machine locale. Recharger la page après une modification. Pour changer le port : `PORT=4322 npm run dev`.

## Vérifier et construire

```sh
npm run check
npm run build
npm run preview
```

`check` valide la syntaxe JavaScript du site, les ancres, les ressources locales et les contacts configurés. `build` recrée uniquement le dossier généré `dist/` et y copie les cinq fichiers nécessaires. `preview` sert ce build sur le même port que le serveur de développement ; arrêter ce dernier avant de lancer l’aperçu.

Le résultat est un site statique compatible avec un hébergement dans un sous-dossier. Aucune publication ni aucun déploiement automatique n’est configuré.

## Personnaliser

- **Textes, sections et projets** : `index.html`. Les sections À propos, Projets et Contact ont des ancres stables. Le seul projet présenté est ce site lui-même. Dupliquer l’article `.project-card` pour ajouter une réalisation réelle, puis adapter son contenu et son numéro.
- **Contacts** : `site.config.js`. Renseigner `email` et/ou ajouter des objets `{ label, url }` dans `links`. Les liens web doivent être en HTTPS. Les champs vides ne produisent pas de bouton. Aucune coordonnée ni aucun profil n’est prérempli. Vérifier aussi la destination réelle de chaque nouveau lien.
- **Couleurs et mise en page** : variables en tête de `styles.css`. Le thème sombre possède ses propres variables, et les adaptations mobiles se trouvent en fin de fichier.
- **Titre et partage** : métadonnées dans le `<head>` de `index.html`. Ajouter une URL canonique et une image de partage lorsque l’adresse publique et l’image sont connues.
- **Icône** : `favicon.svg`, dessinée dans le dépôt.

Les textes de présentation sont volontairement sobres : pas de biographie, d’employeur, de compétences ou de coordonnées supposés. Remplacer la phrase d’attente du contact une fois des liens réels ajoutés. Sans JavaScript, la navigation, le contenu et les détails du projet restent utilisables ; le sélecteur de thème et les contacts configurés nécessitent JavaScript. Pour rendre ces contacts disponibles sans JavaScript, les écrire également en HTML.

## Accessibilité et confidentialité

Navigation clavier, lien d’évitement, focus visibles, titres hiérarchisés, illustrations décoratives masquées aux lecteurs d’écran, respect du mouvement réduit et bouton de thème avec état accessible. Le thème suit le système jusqu’à un choix manuel et mémorise ce choix dans `localStorage` si disponible. Aucun cookie, formulaire de collecte ou appel réseau tiers.

## Git et GitHub

Dépôt privé : <https://github.com/LeVraiMattokDev/matt-personal-site>. La branche `main` suit `origin/main`. Le code a été poussé sans publication du site ni déploiement.

Après une modification :

```sh
npm run check
npm run build
git add .
git commit -m "Décrire la modification"
git push
```

La CLI GitHub doit être authentifiée (`gh auth login`) sur une nouvelle machine. Le site local et son build fonctionnent sans connexion GitHub.

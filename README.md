# Bestmail

Site vitrine et maquette de messagerie en français.

## Fichiers
- `index.html` : page d'accueil.
- `home.css` : style de la page d'accueil.
- `mail.html` : maquette de boîte mail.
- `style.css` et `app.js` : interface de démonstration.

## État du projet
La boîte mail actuelle est une démonstration locale : elle ne permet pas d'envoyer ou de recevoir de vrais courriels. Les données de démonstration sont stockées dans le navigateur.

## Pour un vrai service de courriel
Il faut construire un backend sécurisé, une authentification, une base de données et connecter un serveur ou fournisseur de messagerie. Il faudra aussi un domaine configuré avec MX, SPF, DKIM et DMARC. GitHub Pages héberge le site web, mais ne fournit pas de serveur de messagerie. Les offres gratuites ont généralement des quotas et ne garantissent pas un service email illimité.

## Publication
Le dépôt contient un workflow GitHub Actions pour publier le site sur GitHub Pages.
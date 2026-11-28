# Bestmail

Projet de messagerie web en français.

## Version actuelle

Cette première version est une maquette webmail : boîte de réception, recherche, favoris, rédaction et dossier des messages envoyés. Les messages de démonstration et les messages rédigés sont conservés dans le navigateur.

**Important :** ce n'est pas encore un vrai service de courrier électronique. Aucun message n'est réellement envoyé ou reçu. Il n'y a pas encore de comptes utilisateurs ni de serveur mail.

## Publier gratuitement avec GitHub Pages

1. Dans le dépôt, ouvre **Settings**.
2. Dans le menu de gauche, ouvre **Pages**.
3. Sous **Build and deployment**, choisis **Deploy from a branch**.
4. Sélectionne la branche **main** et le dossier **/(root)**.
5. Clique sur **Save** et attends la publication.

Le site sera accessible à l'adresse indiquée par GitHub dans cette page Pages.

## Pour créer un vrai service mail

Il faudra ensuite ajouter un backend sécurisé, une base de données, une authentification, puis un service de messagerie avec domaine et DNS (MX, SPF, DKIM, DMARC). GitHub Pages n'héberge pas de serveur SMTP/IMAP.
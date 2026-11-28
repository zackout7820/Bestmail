# Bestmail — intégration Supabase (branche de préparation)

Cette branche n'est pas publiée sur le site public.

## Ce qui est préparé
- Authentification Supabase avec adresse de contact réelle et mot de passe.
- Profil créé automatiquement par le trigger SQL dans `auth.users`.
- Messagerie interne par identifiant Bestmail (`username@bestmail.com`).
- Les politiques RLS contrôlent l'accès aux messages.

## Avant publication
1. Un parent/tuteur doit examiner les règles de confidentialité, l'inscription et les conditions applicables.
2. Dans Supabase Auth, configurer les URL autorisées et l'URL de redirection GitHub Pages.
3. Tester la confirmation d'adresse courriel.
4. Vérifier les politiques RLS et le trigger de création de profil.
5. Ne jamais mettre une clé `service_role` dans le navigateur.
6. Ne pas présenter `@bestmail.com` comme une adresse email externe fonctionnelle : c'est un identifiant de messagerie interne seulement.

## Fichiers
- `supabase-client.js` : client navigateur avec clé publishable.
- `auth-supabase.js` : inscription et connexion.
- `mail-supabase.js` : liste et envoi de messages internes.

Le site public actuel demeure inchangé tant que cette branche n'est pas fusionnée.

# Formulaire d'intake client — AA Acquisition

Un formulaire à envoyer par lien à vos clients (centres de beauté,
restaurants, etc.) avant votre réunion de lancement. Il identifie les
ressources qu'ils possèdent déjà et celles qu'il faut encore mettre en
place.

**Site en ligne :** https://ici-fes-beauty.vercel.app

---

## Nouveautés de cette version (v2)

- **Bilingue français / arabe** : bouton FR/AR en permanence en haut de
  page. En arabe, toute la mise en page se retourne (RTL), pas seulement
  le texte. Le choix de langue est mémorisé dans le navigateur du client.
- **Mode sombre / clair** : détecté automatiquement selon les préférences
  du téléphone/ordinateur du client au premier chargement, avec un bouton
  pour forcer l'un ou l'autre. Choix mémorisé aussi.
- **Formulaire en 4 étapes** avec barre de progression, au lieu d'une
  longue page unique : (1) Informations générales et site web, (2)
  Ressources techniques, (3) À propos du service, (4) Avantages
  concurrentiels et budget + récapitulatif avant envoi.
- **Téléphone formaté automatiquement** avec l'indicatif marocain +212
  par défaut.
- **Vérification du site web** : si le client indique un lien, le serveur
  essaie de le joindre et affiche une coche verte ou un avertissement.
- **Sauvegarde automatique** : la progression du client est enregistrée à
  chaque changement d'étape. S'il ferme la page et revient plus tard sur
  le même lien (même navigateur), il reprend exactement où il s'était
  arrêté.
- **Détection des doublons** : si un client soumet une deuxième fois avec
  le même email, on lui demande confirmation avant de remplacer sa
  précédente réponse.
- **Anti-spam** : un champ invisible piège les robots qui remplissent les
  formulaires automatiquement.

Le texte d'introduction, toutes les questions et tous les messages
existent dans les deux langues (`app/lib/i18n.ts`).

---

## Déploiement — rien à faire

Ce dépôt est déjà connecté à Vercel via GitHub. **Chaque fois que du code
est poussé sur la branche `master`, le site se republie automatiquement**
— pas besoin de retourner sur le tableau de bord Vercel pour cette mise à
jour ni les suivantes.

---

## Base de données Supabase

Le projet Supabase existant (`aa-acquisition-intake`) a été mis à jour
pour cette version — la table a été reconstruite pour supporter les
brouillons et la reprise de session. Si vous deviez un jour recréer ce
projet de zéro :

1. Allez sur https://supabase.com/dashboard → New project.
2. Dans **SQL Editor**, collez et exécutez le contenu de
   `supabase/migration.sql`.
3. Copiez l'**URL du projet** et la **clé publique (anon/publishable)**
   depuis Project Settings → API, et mettez-les dans les variables
   d'environnement Vercel (voir tableau plus bas) — inutile de les
   changer si vous réutilisez le projet actuel.

### Comment les données sont protégées

La clé "anon" Supabase est publique par conception (c'est ainsi que
Supabase la documente). Pour cette raison, **aucune donnée client n'est
accessible directement via cette clé** : la table n'accorde aucun droit
de lecture/écriture direct au rôle `anon`. Le site ne peut lire ou écrire
que via deux fonctions restreintes côté base de données :
- une pour récupérer *son propre* brouillon (il faut connaître l'identifiant
  de session exact, un jeton aléatoire impossible à deviner),
- une pour enregistrer une réponse, qui vérifie elle-même les doublons.

Concrètement : même si quelqu'un récupérait la clé publique, il ne
pourrait pas dresser la liste de vos clients ni lire leurs coordonnées.

### Consulter les réponses

1. https://supabase.com/dashboard/project/jygxokljpbshtsclvgzt → **Table
   Editor** → table `intake_submissions`.
2. La colonne **`status`** distingue :
   - `draft` : formulaire commencé mais pas encore terminé (utile pour
     relancer un client qui a abandonné en cours de route),
   - `completed` : formulaire entièrement envoyé.
3. Vous pouvez trier, filtrer (par exemple `status = completed`), ou
   exporter en CSV depuis ce tableau.

---

## Contenu du formulaire

- **Étape 1** : entreprise, contact, email, téléphone, site web (avec
  accès admin si applicable).
- **Étape 2** : Meta Ads Business Manager, développeur, base de données
  clients, bibliothèque média.
- **Étape 3** : client idéal, bénéfice du service, tarif, mode de
  livraison, notes libres.
- **Étape 4** : 5 avantages concurrentiels, un point faible, budget
  publicitaire quotidien, puis récapitulatif complet avant l'envoi final.

---

## Structure technique (pour référence)

```
app/
  page.tsx                 — l'assistant en 4 étapes (composant principal)
  layout.tsx, globals.css  — polices, variables CSS clair/sombre
  lib/
    i18n.ts                 — dictionnaire de traduction FR/AR
    theme.ts                 — hook pour le mode sombre/clair
    validation.ts             — email, URL, téléphone, liens Drive
    session.ts                 — identifiant de session (navigateur)
    types.ts                    — forme des données du formulaire
    supabaseServer.ts            — client Supabase (serveur uniquement)
  components/
    ui.tsx, ProgressBar.tsx, TopBar.tsx, PhoneField.tsx, Modal.tsx
  api/
    draft/route.ts           — sauvegarde/reprise automatique
    submit/route.ts            — envoi final + détection de doublon
    check-url/route.ts           — vérifie qu'un site web répond
supabase/
  migration.sql               — schéma + fonctions de sécurité
```

- **Next.js** (App Router, TypeScript), **Tailwind CSS** (`darkMode: 'class'`,
  couleurs via variables CSS pour s'adapter aux deux thèmes).
- **libphonenumber-js** pour le formatage du téléphone.
- **Supabase** pour le stockage, sans authentification requise côté client.

### Variables d'environnement

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | URL de votre projet Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Clé publique ("anon"/"publishable") de votre projet Supabase |

Ces variables ne sont utilisées que côté serveur (dans `app/api/**`), jamais
envoyées au navigateur du client. Pour le développement local, copiez
`.env.local.example` vers `.env.local` et renseignez ces deux valeurs.

### Lancer le projet en local (optionnel, pour développeurs)

```bash
npm install
npm run dev
```

Puis ouvrez http://localhost:3000.

---

## Questions fréquentes

**Puis-je changer les textes ou les couleurs ?**
Les textes (français et arabe) sont dans `app/lib/i18n.ts`. Les couleurs
sont des variables CSS dans `app/globals.css` (`:root` pour le mode clair,
`.dark` pour le mode sombre).

**Comment ajouter un champ au formulaire ?**
Il faut l'ajouter dans `app/lib/types.ts` (forme des données), dans
`app/page.tsx` (champ visible), dans `app/lib/i18n.ts` (traductions), dans
les routes API concernées, et une colonne correspondante dans la table
Supabase. N'hésitez pas à redemander à Claude de le faire pour vous.

**Un client peut-il reprendre son brouillon sur un autre appareil ?**
Non, la reprise fonctionne uniquement sur le même navigateur (l'identifiant
de session est stocké localement). S'il change d'appareil, il recommence
un nouveau formulaire — ce qui déclenchera l'avertissement de doublon à
l'envoi s'il utilise le même email qu'une réponse déjà complétée.

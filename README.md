# Formulaire d'intake client — AA Acquisition

Un formulaire à page unique à envoyer par lien à vos clients (centres de
beauté, restaurants, etc.) avant votre réunion de lancement. Il identifie les
ressources qu'ils possèdent déjà et celles qu'il faut encore mettre en place.

Les réponses sont enregistrées directement dans une base de données Supabase,
consultables dans un tableau — pas besoin d'interface d'administration.

---

## 🎉 Ce qui est déjà fait pour vous

Pour vous éviter de manipuler des configurations techniques, votre base de
données a déjà été créée et configurée :

- **Projet Supabase** : `aa-acquisition-intake`
- **Tableau de bord** : https://supabase.com/dashboard/project/jygxokljpbshtsclvgzt
- **Table** `intake_submissions` déjà créée avec toutes les colonnes du
  formulaire (voir `supabase/migration.sql` si vous voulez la recréer un jour
  dans un nouveau projet).

Il ne vous reste qu'une seule étape technique : **connecter ce projet à
Vercel** pour que le formulaire soit en ligne (accessible par un lien). C'est
expliqué pas à pas ci-dessous, ça prend environ 5 minutes.

---

## Étape 1 — Déployer le formulaire sur Vercel

Vercel est le service qui héberge votre site et le rend accessible sur
Internet via un lien.

1. Allez sur https://vercel.com/new et connectez-vous avec le compte qui a
   accès au dépôt GitHub `afere100/ici-fes-beauty` (votre compte Google
   `aymanafere@gmail.com`).
2. Cliquez sur **Import** en face du dépôt `ici-fes-beauty`.
   - Si le dépôt n'apparaît pas dans la liste, cliquez sur "Adjust GitHub App
     Permissions" et autorisez l'accès au dépôt.
3. Dans l'écran de configuration qui s'affiche :
   - **Branch** : choisissez `claude/aa-acquisition-intake-form-hijjn0` (ou la
     branche `main`/`master` une fois que vous aurez fusionné la Pull
     Request).
   - Laissez le **Framework Preset** sur `Next.js` (détecté automatiquement).
4. Ouvrez la section **Environment Variables** et ajoutez ces deux lignes
   (copiez-collez exactement ces valeurs) :

   | Nom de la variable | Valeur |
   |---|---|
   | `NEXT_PUBLIC_SUPABASE_URL` | `https://jygxokljpbshtsclvgzt.supabase.co` |
   | `NEXT_PUBLIC_SUPABASE_ANON_KEY` | `sb_publishable_Gwr6xWFNGU1iyo5JO37eBQ_BhR1_jwx` |

   > Cette clé "anon" est **publique par conception** — elle est faite pour
   > être utilisée depuis un navigateur. Elle ne permet que d'ajouter une
   > réponse au formulaire, jamais de lire ou modifier les réponses des
   > autres. Vous pouvez donc la partager sans risque avec Vercel.

5. Cliquez sur **Deploy**. Attendez 1 à 2 minutes — Vercel installe et
   construit le site automatiquement.
6. Une fois terminé, Vercel affiche un lien du type
   `https://ici-fes-beauty.vercel.app`. C'est le lien à envoyer à vos clients !

**Bonus automatique** : une fois ce premier déploiement fait, Vercel restera
connecté à votre dépôt GitHub. Si vous (ou Claude) modifiez le code plus tard
et poussez les changements sur GitHub, Vercel republiera automatiquement la
nouvelle version — vous n'aurez plus jamais à refaire cette étape.

---

## Étape 2 — Tester le formulaire

Ouvrez le lien Vercel obtenu à l'étape précédente sur votre téléphone et sur
ordinateur, remplissez le formulaire avec de fausses données, et vérifiez que
le message de confirmation s'affiche ("Merci, vos informations ont bien été
reçues...").

---

## Étape 3 — Consulter les réponses des clients

1. Allez sur https://supabase.com/dashboard/project/jygxokljpbshtsclvgzt
2. Dans le menu de gauche, cliquez sur **Table Editor**.
3. Sélectionnez la table `intake_submissions`.
4. Chaque ligne correspond à une réponse d'un client. Vous pouvez trier,
   filtrer, ou exporter en CSV depuis ce tableau (bouton "Export" en haut).

Si vous avez fait le test de l'étape 2, pensez à supprimer cette ligne de
test en cliquant sur la case à cocher puis sur "Delete".

---

## Contenu du formulaire

Le formulaire comprend :
- **Informations générales** : entreprise, contact, email, téléphone.
- **Site web** : existant ou non, avec accès admin si applicable.
- **Meta Ads Business Manager** : accès à donner à l'agence.
- **Développeur** : coordonnées si le client en a un.
- **Base de données clients** : type de données et lien de partage.
- **Bibliothèque média** : photos/vidéos disponibles.
- **Notes additionnelles** (libre).
- **À propos du service** : client idéal, bénéfice du service, tarif, mode de
  livraison, 5 avantages concurrentiels, un point faible, et le budget
  publicitaire quotidien.

Les champs conditionnels (site web, Business Manager, développeur, base de
données, médiathèque) s'affichent ou se cachent automatiquement selon les
réponses Oui/Non, sans recharger la page.

---

## Structure technique (pour référence)

```
app/
  page.tsx              — le formulaire (une seule page)
  components/ui.tsx      — éléments réutilisables (sections, champs, boutons Oui/Non)
  api/submit/route.ts    — reçoit les données et les enregistre dans Supabase
  layout.tsx, globals.css
supabase/
  migration.sql           — script SQL de création de la table (déjà exécuté)
```

- **Next.js** (App Router, TypeScript) — le framework du site.
- **Tailwind CSS** — pour le style (couleurs de marque : fond sombre, accents
  magenta `#e040fb` et or `#f5c842`).
- **Supabase** — stocke les réponses, aucune authentification requise.

### Variables d'environnement

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | URL de votre projet Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Clé publique ("anon"/"publishable") de votre projet Supabase |

Pour le développement local, copiez `.env.local.example` vers `.env.local` et
renseignez ces deux valeurs (voir tableau ci-dessus pour les vraies valeurs).
Ce fichier `.env.local` ne doit jamais être commité (il est déjà exclu via
`.gitignore`).

### Lancer le projet en local (optionnel, pour développeurs)

```bash
npm install
npm run dev
```

Puis ouvrez http://localhost:3000.

---

## Questions fréquentes

**Puis-je changer les textes ou les couleurs ?**
Oui, tout le contenu du formulaire se trouve dans `app/page.tsx`, et les
couleurs de marque dans `tailwind.config.js` (section `theme.colors.brand`).

**Comment ajouter un champ au formulaire ?**
Il faudrait à la fois ajouter le champ dans `app/page.tsx`, dans
`app/api/submit/route.ts`, et une colonne correspondante dans la table
Supabase (via l'onglet SQL Editor du tableau de bord). N'hésitez pas à
redemander à Claude de le faire pour vous.

**Est-ce que mes clients peuvent voir les réponses des autres ?**
Non. La sécurité de la base de données (Row Level Security) autorise
uniquement l'ajout d'une nouvelle réponse depuis le formulaire public ; la
lecture des réponses n'est possible que depuis le tableau de bord Supabase,
avec votre propre compte.

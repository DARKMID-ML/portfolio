# 📘 Portfolio — PRD & TRD

> **Stack** : Next.js 14 + Drizzle + Neon + shadcn/ui + Tailwind · Laravel 13 (Inertia.js)  
> **Domaine** : Portfolio développeur full-stack  
> **Statut** : En cours

---

## Déploiement sur Render

L'application Laravel nécessite PHP ; le service Render doit utiliser l'environnement **Docker** (fichier `Dockerfile` à la racine), et non le runtime Node/Bun. Le conteneur construit les assets Vite, applique les migrations et crée/synchronise le compte administrateur à partir des variables d'environnement.

Configurer dans **Render → Environment** :

| Variable         | Valeur                                                                                |
| ---------------- | ------------------------------------------------------------------------------------- |
| `APP_ENV`        | `production`                                                                          |
| `APP_DEBUG`      | `false`                                                                               |
| `APP_KEY`        | Clé générée avec `php artisan key:generate --show` (garder secrète)                   |
| `APP_URL`        | URL HTTPS du service Render                                                           |
| `DB_CONNECTION`  | `pgsql` pour Neon/PostgreSQL                                                          |
| `DB_URL`         | URL PostgreSQL complète (Laravel lit `DB_URL`, pas `DATABASE_URL`)                    |
| `ADMIN_NAME`     | Nom affiché dans l'administration                                                     |
| `ADMIN_EMAIL`    | Adresse utilisée pour se connecter                                                    |
| `ADMIN_PASSWORD` | Mot de passe unique d'au moins 16 caractères ; générer avec `openssl rand -base64 32` |

Si `DB_URL` est définie, elle supplante `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME` et `DB_PASSWORD`. Le conteneur installe `pdo_pgsql`, nécessaire pour PostgreSQL. Sans `DB_URL`, renseigner les variables `DB_*` une par une.

Ouvrir `/login` pour accéder au panneau d'administration. Les identifiants sont ceux définis par `ADMIN_EMAIL` et `ADMIN_PASSWORD` ; ils ne sont pas inclus dans le dépôt. La base SQLite incluse dans le conteneur est éphémère : utiliser une base de données et un disque persistants pour conserver les données entre les déploiements.

---

## 1. PRD

### Objectifs

- Site vitrine développeur full-stack
- Blog/tutoriels techniques (MDX)
- Backend Laravel API + Frontend Next.js

### User Stories

| #   | En tant que… | Je veux…           | Afin de…              |
| --- | ------------ | ------------------ | --------------------- |
| 1   | Visiteur     | voir mon portfolio | découvrir mes projets |
| 2   | Visiteur     | lire mes tutoriels | apprendre             |
| 3   | Recruteur    | télécharger mon CV | me contacter          |
| 4   | Moi-même     | gérer mes posts    | publier du contenu    |

### Priorité : **P1**

---

## 2. TRD

### Frontend

- **Framework** : Next.js 14
- **Langage** : TypeScript
- **ORM** : Drizzle ORM
- **DB** : Neon (PostgreSQL serverless)
- **UI** : Tailwind + shadcn/ui
- **Content** : @mdxeditor/editor
- **Runtime** : Bun

### Backend

- **Framework** : Laravel 13
- **Langage** : PHP 8.3
- **Auth** : Laravel Breeze ( Inertia.js)
- **ORM** : Eloquent

### Scripts

```bash
npm run dev        # Next dev server
npm run db:push    # Drizzle push
npm run db:studio  # Drizzle studio
npm run start      # Bun production
```

---

## 3. AppFlow — Blogging Flow

```
1. Client → GET /blog
2. Next.js → Drizzle → Neon DB
3. Return posts → render
4. Admin → POST /admin/posts (auth required)
5. Laravel API → store → redirect
```

---

## 4. Design UI/UX

### Design System

- **Palette** : slate-900 bg, blue-500 primary, slate-100 text
- **Composants** : shadcn/ui (Button, Card, Dialog, Form)
- **Typographie** : Inter

### Wireframe — Homepage

```
┌─────────────────────────────────────┐
│  Hero : Nom + titre + CTA           │
├─────────────────────────────────────┤
│  Projects grid                      │
│  ┌─────────────┐ ┌─────────────┐    │
│  │ ProjectCard │ │ ProjectCard │    │
│  └─────────────┘ └─────────────┘    │
├─────────────────────────────────────┤
│  Blog preview                       │
│  ┌───────────────────────────────┐  │
│  │ PostCard x 3                  │  │
│  └───────────────────────────────┘  │
└─────────────────────────────────────┘
```

---

## 5. Schéma Backend

### Drizzle (Next.js / Neon)

```typescript
export const users = pgTable('users', {
    id: uuid('id').primaryKey().defaultRandom(),
    email: varchar('email', { length: 255 }).unique().notNull(),
    name: varchar('name', { length: 255 }),
});

export const posts = pgTable('posts', {
    id: uuid('id').primaryKey().defaultRandom(),
    title: varchar('title', { length: 255 }).notNull(),
    content: text('content'),
    authorId: uuid('author_id').references(() => users.id),
});
```

### Laravel (Backend)

```php
// routes/api.php
Route::apiResource('projects', ProjectController::class);
Route::apiResource('posts', PostController::class);
```

---

## 6. Plan d’Implémentation — Sprint 1 semaine

| Jour | Tâche                       | Status |
| ---- | --------------------------- | ------ |
| J1   | Next.js setup + shadcn/ui   | ☐      |
| J2   | Drizzle schema + migrations | ☐      |
| J3   | Blog posts (MDX) + content  | ☐      |
| J4   | Laravel API + Inertia auth  | ☐      |
| J5   | Déploiement (Vercel/Neon)   | ☐      |

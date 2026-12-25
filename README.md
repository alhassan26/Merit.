# Merit

Premium marketplace for quality products. Free shipping, easy returns, and trusted sellers.

Built with Next.js 15 (App Router), React 19, Tailwind CSS v4, Prisma + PostgreSQL, NextAuth, Redux Toolkit, and UploadThing.

## Features

- **Shopping** — product catalog, search, product details, cart (Redux), checkout
- **Stores** — vendor storefronts, store admin (add/manage products, orders), store approval flow
- **Orders** — buyer order history, order tracking, order items
- **Ratings & reviews** — per product, tied to orders
- **Coupons** — public/new-user/member coupons with expiry
- **Addresses** — saved user addresses
- **Auth** — NextAuth (credentials + optional Google/GitHub OAuth), role-based access (user/admin)
- **Admin dashboard** — approve stores, manage coupons, view stats
- **File uploads** — UploadThing v7 for product images and avatars

## Tech stack

| Layer | Tech |
|-------|------|
| Framework | Next.js 15 (App Router, Turbopack) |
| UI | React 19, Tailwind CSS v4, Lucide icons |
| State | Redux Toolkit (cart) |
| Database | PostgreSQL via Prisma ORM (driver adapters) |
| Auth | NextAuth v4 + `@auth/prisma-adapter` |
| Uploads | UploadThing v7 |
| Forms/toast | `react-hot-toast`, `react-hook-form` (via components) |
| Charts | Recharts (admin dashboard) |
| Language | TypeScript |

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Set up environment

Copy the example file and fill in your values:

```bash
cp .env.example .env
```

Required variables:

| Variable | Purpose |
|----------|---------|
| `DATABASE_URL` | PostgreSQL connection string (pgbouncer) |
| `DIRECT_URL` | Direct PostgreSQL connection (migrations) |
| `NEXTAUTH_URL` | App URL (e.g. `http://localhost:3000`) |
| `NEXTAUTH_SECRET` | `openssl rand -base64 32` |
| `GOOGLE_CLIENT_ID` / `GOOGLE_CLIENT_SECRET` | Optional Google OAuth |
| `GITHUB_CLIENT_ID` / `GITHUB_CLIENT_SECRET` | Optional GitHub OAuth |
| `UPLOADTHING_SECRET` / `UPLOADTHING_APP_ID` / `UPLOADTHING_REGION` | UploadThing v7 |
| `UPLOADTHING_TOKEN` | Optional full v7 token override |
| `ADMIN_EMAILS` | Comma-separated emails allowed into `/admin` |

Never commit `.env` — it's gitignored.

### 3. Set up the database

```bash
npx prisma migrate dev
npx prisma generate
```

### 4. Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start dev server with Turbopack |
| `npm run build` | Build for production |
| `npm run start` | Start production server |
| `npm run lint` | Run Next.js lint |

## Project structure

```
app/              # Next.js App Router (pages, API routes)
components/       # Shared React components
lib/              # Prisma client, auth options, Redux slices, hooks
prisma/           # Prisma schema
assets/           # Product and brand images
public/           # Static assets
```

## Deployment

- Database: any PostgreSQL provider (Supabase, Neon, RDS, etc.)
- App: Vercel, Railway, Fly, or any Node host
- Set all `.env.example` variables in your hosting provider
- Run `npx prisma migrate deploy` on deploy

## License

[MIT](LICENSE.md)

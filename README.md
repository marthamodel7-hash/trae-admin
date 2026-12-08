# TRADƎ Admin Portal

The admin panel of the TRADƎ marketplace, deployed as its own Next.js app and Vercel project.

Split from `marthamodel7-hash/trae-marketplace` @ commit `3e825f0`.

It is one of three apps sharing **one database** (Neon Postgres) and **one set of Blob stores**:

| App | Repo | Role |
|---|---|---|
| Storefront | `trae-marketplace` | customers |
| **Admin** | **`trae-admin`** | platform operators |
| Vendor | `trae-vendor` | vendors + applications |

## How the apps connect

There is no HTTP gateway between them. Each app talks to the same Postgres directly via Prisma, using the same `DATA_ENCRYPTION_KEY` (so encrypted CNIC/IBAN values are readable in every app) and the same Vercel Blob store IDs. Cross-app links use `NEXT_PUBLIC_*` env vars.

Sessions live in the shared `Session` table, but the `trae_session` cookie is host-scoped, so each app has its own login page. Admin sign-in is role-gated (`ADMIN`/`SUPER_ADMIN` only).

## Shared code

`prisma/schema.prisma`, `src/lib/**`, `src/components/ui/**`, `src/components/layout/portal-shell.tsx`, `src/components/layout/portal-sign-out-button.tsx` and `src/app/globals.css` are **copied from `trae-marketplace`** (the source of truth).

After changing any of them in the main repo, run there:

```bash
node scripts/sync-core.mjs ../trae-admin ../trae-vendor
```

Schema changes: edit only in `trae-marketplace`, sync, then run `prisma db push` **from the main repo only**.

## Local development

```bash
npm install
cp .env.example .env   # DATABASE_URL must point at the same Postgres the storefront uses
npm run dev -- -p 3101
```

Sign in with an admin account, e.g. the seeded `admin@trae.pk`.

## Deploy

Vercel project `trae-admin`. Required env (copy values from the `trae-marketplace` project):

- `DATABASE_URL`, `DATA_ENCRYPTION_KEY`, `SESSION_SECRET`
- `BLOB_PUBLIC_STORE_ID`, `BLOB_PRIVATE_STORE_ID` (connect the existing stores to this project in the Vercel dashboard; OIDC auth is automatic)
- `NEXT_PUBLIC_STOREFRONT_URL`, `NEXT_PUBLIC_VENDOR_URL`

Never run `prisma db push` or the seed scripts from this repo.

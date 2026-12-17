# Fintarg Official Portfolio

> **Proprietary software. All rights reserved. Copyright holder to be confirmed (see [NOTICE](NOTICE)).**
> Unauthorized copying, modification, redistribution, republishing, hosting and commercial use are prohibited without prior written permission, subject to applicable law. See [LICENSE](LICENSE) and [NOTICE](NOTICE).

An animated product portfolio for Fintarg, Sri Lanka's modern Personal & Business Finance OS, with an admin panel for content, screenshots, videos, pricing, and approved customer material.

**Stack:** React (Vite) · Tailwind · framer-motion · Express · MongoDB Atlas (mongoose) · local file uploads. All JavaScript.

**Runtime:** Node.js 22 LTS or a compatible newer release, with npm.

## Structure

```
.github/workflows/ci.yml   build check
backend/                   Express API
  app.js                   middleware + routes
  routes/                  public, auth, admin, media, categories
  models/                  mongoose models
  lib/                     db, auth, validators, file storage, helpers
  .env.example             copy to .env and fill in
  scripts/seed.js          creates the admin user + default content
frontend/                  React app (Vite)
  src/pages/               home + admin pages
  src/components/          portfolio + admin components
uploads/                   photos and videos added from the admin (created automatically)
server.js                  entry point (API, and serves frontend/dist outside Vercel)
vercel.json                Vercel build + routing
LICENSE                    proprietary licence (all rights reserved)
NOTICE                     authors, ownership status, third-party materials
docs/REPOSITORY_ACCESS.md  GitHub access controls and backups
```

## Run locally

```bash
npm install
npm --prefix frontend install
cp backend/.env.example backend/.env   # then fill in every value
npm run seed                # creates the admin user, default content and categories
npm run dev                 # API on http://localhost:5000
npm run dev:frontend        # site on http://localhost:5173 (proxies /api to :5000)
```

Use two PowerShell terminals for development: run `npm run dev` in the first and `npm run dev:frontend` in the second. The backend is available at `http://localhost:5000`; Vite is available at `http://localhost:5173` and proxies `/api` and `/uploads` to the backend.

Or build once and serve everything from one port: `npm run build && npm start` → http://localhost:5000.

- `AUTH_SECRET`: at least 32 random characters (`openssl rand -base64 32`).
- `ADMIN_PASSWORD` must be at least 12 characters. Remove it from `backend/.env` after seeding.
- Sign in at `/admin/login`. Re-running `npm run seed` never overwrites existing content or the admin password.
- Without `MONGODB_URI` the public site shows the built-in Fintarg content.

The conversion preserves the portfolio's existing database keys, routes, upload records, and media architecture. It does not delete or reset existing records.

## Environment configuration

Copy `backend/.env.example` to `backend/.env`. Keep the file private; `.gitignore` excludes `.env` files. Configure:

- `PORT=5000` and `SITE_URL=http://localhost:5000` for local use.
- `AUTH_SECRET` with a cryptographically random value of at least 32 characters.
- `MONGODB_URI` with the existing authorized portfolio database connection. Never point this CMS at the Fintarg financial application's production database.
- `ADMIN_NAME`, `ADMIN_EMAIL`, and an initial `ADMIN_PASSWORD` of at least 12 characters before running the seed command.
- Cloudinary values only when valid credentials are available.

The public portfolio works without MongoDB. Admin login, content persistence, activity logs, settings, and database-backed media metadata require MongoDB. Cloudinary-backed portfolio image uploads additionally require valid Cloudinary credentials.

## Initialize the admin

With authorized MongoDB and admin values configured, run:

```powershell
npm run seed
```

The seed is idempotent: it creates missing Fintarg defaults and does not replace an existing admin password. After a successful first seed, remove `ADMIN_PASSWORD` from `backend/.env` if it is no longer needed.

## Production-style local verification

```powershell
npm run build
npm start
```

Then open `http://localhost:5000`. Express serves the compiled frontend and the API from the same origin.

## Troubleshooting

- If port 5000 or 5173 is occupied, stop the existing process before restarting the relevant server.
- If Vite or Node reports `spawn EPERM` on Windows, close processes holding `node_modules`, retry from PowerShell, and check antivirus or controlled-folder restrictions.
- If the public page works but admin login does not, confirm `MONGODB_URI` and run `npm run seed` with authorized credentials.
- If an upload fails while other CMS features work, verify the Cloudinary variables and account permissions.
- A startup message that `MONGODB_URI` is not set is expected in fallback-only development mode.

## Services

**MongoDB Atlas**: free cluster, a database user, network access.

## Adding photos and videos

In the admin content area, add approved Fintarg screenshots, videos, verified client logos, and customer material. Image uploads support JPG, PNG, and WebP. For long videos use an approved YouTube link.

## Deploy to Vercel

Import the repo and add the variables from `backend/.env.example`. `vercel.json` builds `frontend/` as static files and runs `server.js` for `/api/*`.

**Note:** Vercel's filesystem is read-only, so uploading files from the admin does not work there (YouTube/Vimeo links still do). Run on a normal server (VPS, Render, Railway with a disk) to use file uploads.

## Security notes

- One admin account; httpOnly session cookie, 12 hours, signed out everywhere when the password changes.
- Login is rate-limited (5 failures → 15-minute pause). State-changing requests must come from the site's own origin.
- Uploads are checked for type and size before they are saved, and need an admin session.
- External videos are limited to YouTube and Vimeo.

## Copyright and license

Copyright (c) 2026 Mobixa Portfolio authors and/or Raxwo (Pvt) Ltd (rights holder to be confirmed). All rights reserved.

Mobixa Portfolio is proprietary and confidential. It is **not** open source.

**Ownership is not yet confirmed.** The project was written by Pahasara Bandara, Dineth Sanjula Weerakodye and Nipun Induwara, and was developed under Raxwo (Pvt) Ltd. There is currently no written copyright assignment between them and the company, so this repository does not claim that the developers, or the company, or both, own it. That has to be settled in writing. See [NOTICE](NOTICE) for what needs confirming.

- **Not allowed without prior written permission** (subject to applicable law): copying, modifying, redistributing, republishing, hosting, selling or any commercial use of this code, design, text or documentation.
- **What is protected:** the original source code, UI design, documentation and other original materials of this project.
- **What is not covered:** third-party packages, fonts, Pexels photos and online services keep their own licences and terms. The Raxwo and Mobixa names and logos, client logos, screenshots and testimonials also need their owners' permission. See [NOTICE](NOTICE).
- **Permission requests:** Dineth Sanjula Weerakodye (primary contact), dinethsanjula647@gmail.com. The contact coordinates requests. Permission has to come from whoever holds the rights, as set out in [LICENSE](LICENSE).
- **Independent development:** the licence protects this project's code and materials. It does not stop anyone from independently building similar software without using them.
- **Governing law:** the laws of Sri Lanka, subject to legal review.

The project has not been registered with, or certified by, any copyright office. Have a lawyer review the [LICENSE](LICENSE) and [NOTICE](NOTICE).

For GitHub access controls and backups, see [docs/REPOSITORY_ACCESS.md](docs/REPOSITORY_ACCESS.md).

# ASIL ABIK — Production-Ready Commerce Foundation

Full-stack Next.js + Prisma platform for ASIL ABIK with storefront, protected admin dashboard, multilingual CMS models, real database-backed products/settings, role-based admin sessions, audit logs, and API routes.

## Run

```bash
cp .env.example .env
npm install
npm run prisma:generate
npm run db:push
SEED_ADMIN_PASSWORD='ChangeMe123!' npm run db:seed
npm run dev
```

Open `http://localhost:3000` and `http://localhost:3000/admin`.

## Security

Secrets live in environment variables only. Admin passwords are hashed with bcrypt. Admin pages and mutating APIs require an authenticated ADMIN, MANAGER, or EDITOR session depending on operation.

## Cloudflare Wrangler SPA deployment

This repository includes a Wrangler-compatible static SPA output. Run:

```bash
npm run build
npm run deploy
```

Wrangler must publish the generated `dist` folder, not the source tree. The required setting is:

```toml
[assets]
directory = "./dist"
not_found_handling = "single-page-application"
```

The build script creates `dist/index.html`, `dist/assets/app.css`, and `dist/assets/app.js`; Cloudflare then serves `index.html` for direct reloads of internal routes such as `/admin/products`.

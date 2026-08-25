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

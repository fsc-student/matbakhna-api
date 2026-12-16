# matbakhna-api

[![CI](https://github.com/fsc-student/matbakhna-api/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/fsc-student/matbakhna-api/actions/workflows/ci.yml)

The backend of "مطبخنا", the demo recipe app of the Full Stack Course.
Express 5, TypeScript, Zod and Prisma on PostgreSQL.

## Run locally

```bash
cp .env.example .env
docker compose up -d db
npm install
npm run db:migrate
npm run db:seed
npm run dev
```

The API listens on http://localhost:4000. Health check: `GET /api/v1/health`.

## Scripts

| Script | What it does |
|---|---|
| `npm run dev` | start with reload (tsx watch) |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript, no output |
| `npm test` | Vitest |
| `npm run build` | compile to `dist/` |
| `npm start` | run `dist/server.js` |

## Reviews

| Method | Path | Notes |
|---|---|---|
| `GET` | `/api/v1/recipes/:id/reviews` | newest first |
| `POST` | `/api/v1/recipes/:id/reviews` | body: `author`, `rating` (1 to 5), `comment` |

The API tests in `tests/api/reviews.test.ts` run against a real PostgreSQL test database (`DATABASE_URL`), never the development one.

All data is fictional. Passwords in this repository are placeholders.

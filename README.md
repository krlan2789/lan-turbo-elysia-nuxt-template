# lan-turbo-elysia-nuxt-template

TEN Project - Turborepo, Elysia, Nuxt Project Template

```
apps/api        → ElysiaJS REST API (Bun + Prisma + PostgreSQL)  — port 3002
apps/web        → Nuxt 4 frontend   (PrimeVue 4 + Tailwind 4)  — port 3001
packages/types  → shared TypeScript types (lightweight)
```

## Commands

### Root (run from `/`)

| Command               | What                                             |
| --------------------- | ------------------------------------------------ |
| `bun install`         | Install all workspace deps                       |
| `bun run dev`         | Start both apps via turbo (persistent, no cache) |
| `bun run build`       | Build both apps                                  |
| `bun run lint`        | Lint both apps                                   |
| `bun run db:generate` | Regenerate Prisma client                         |

### API (`apps/api/`)

| Command                                 | What                                         |
| --------------------------------------- | -------------------------------------------- |
| `bun run dev`                           | Start with `--watch`                         |
| `bunx prisma migrate dev --name <desc>` | Create & apply migration                     |
| `bunx prisma generate`                  | Regenerate client (run after schema changes) |
| `bunx prisma db push`                   | Push schema without migration (dev only)     |
| `bunx prisma studio`                    | Open Prisma GUI                              |
| `bun run build`                         | Compile to standalone binary (`server`)      |
| `bunx tsc --noEmit`                     | Type check                                   |

### Web (`apps/web/`)

| Command          | What                                              |
| ---------------- | ------------------------------------------------- |
| `bun run dev`    | `nuxt dev` on port **3001**                       |
| `bun run build`  | `nuxt build` (Nitro preset: bun, output: `dist/`) |
| `bun run format` | `prettier . --write`                              |

## First-time setup

1. `bun install`
2. **API**: copy `.env.example` → `.env`, set `DATABASE_URL` and `JWT_SECRET`
3. **API**: `bunx prisma migrate dev --name init`
4. `bun run dev`

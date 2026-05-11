# NUEL — Monorepo Template API

- [Swagger UI](http://localhost:3002/docs) — interactive API documentation (when running)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) v1.x
- [PostgreSQL](https://www.postgresql.org) v13+

### Installation

```bash
# Install dependencies
bun install

# Configure environment
cp .env.example .env
# Fill in the required environment variables

# Run migrations
bunx prisma migrate dev --name init
```

### Development

```bash
# Option 1:
bun run dev
# Option 2:
bun dev
```

# 🚀 AutoPost SaaS — Multi-Platform Short Video Publisher

AutoPost is a high-reliability SaaS platform built for video creators, small teams, and social media managers. It enables creators to upload short-form video content once, customize captions and titles per social network, and publish or schedule posts simultaneously across **TikTok**, **Instagram Reels**, **Facebook Reels**, and **YouTube Shorts** from a single unified dashboard.

---

## ✨ Features

- **Upload Once, Publish Everywhere:** Upload short vertical videos (9:16) and distribute to multiple social accounts in one flow.
- **Provider-Specific Customization:** Customize captions, titles (YouTube Shorts), and hashtags per channel or use a unified base caption.
- **Failure Isolation:** Each destination post executes as an independent job. A failure on one platform (e.g., expired token) will never block or undo successful publishing on other platforms.
- **Robust Idempotency & Retries:** Idempotency key guarantees (`sha256(postDestinationId + attemptGroupId)`) ensure jobs are never published twice, with explicit per-channel retry actions for transient errors.
- **AES-256-GCM OAuth Token Security:** Access and refresh tokens are encrypted at rest using AES-256-GCM and never exposed to the frontend or log files.
- **Asynchronous Queue Engine:** Powered by BullMQ and Redis for scalable media validation, thumbnail generation, and scheduled video publishing.
- **Sleek Glassmorphism Dashboard:** Next.js 14 App Router dashboard with dark-mode aesthetics, live 9:16 post preview, channel status indicators, and real-time publishing metrics.

---

## 🏛 Monorepo Architecture

AutoPost is organized as a high-performance `pnpm` monorepo:

```text
AutoPost/
├── apps/
│   ├── api/             # Express REST API Server (Port 4000)
│   ├── worker/          # BullMQ Asynchronous Background Processing Worker
│   └── web/             # Next.js 14 App Router Frontend Dashboard (Port 3000)
├── packages/
│   ├── db/              # Prisma Client & PostgreSQL Schema definitions
│   ├── shared/          # Shared TypeScript interfaces, API schemas, and Enums
│   ├── security/        # AES-256-GCM token encryption, password hashing, idempotency
│   ├── storage/         # Storage abstraction (Local disk & AWS S3/R2 signed URLs)
│   ├── providers/       # Social Provider Adapters (YouTube, Facebook, Instagram, TikTok)
│   └── queue/           # BullMQ queue manager and Redis connections
└── autopost_saas_engineering_docs/ # Complete technical engineering documentation
```

---

## 🛠 Tech Stack

- **Frontend:** Next.js 14 (App Router), TypeScript, Tailwind CSS, Lucide Icons
- **Backend API:** Node.js, Express, TypeScript, Zod, JWT/Session Cookies
- **Worker & Queues:** Node.js, BullMQ, Redis (`ioredis`)
- **Database:** PostgreSQL, Prisma ORM
- **Security:** AES-256-GCM, Bcrypt
- **Storage:** Local Storage & AWS S3 compatible driver

---

## ⚙️ Quick Start & Installation

### Prerequisites
- **Node.js** >= 20.x
- **pnpm** >= 9.x
- **PostgreSQL** instance
- **Redis** server (local or cloud like Upstash)

### 1. Clone & Install Dependencies
```bash
cd AutoPost
pnpm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and update your database and API credentials:
```bash
cp .env.example .env
```

Key environment variables:
```env
PORT=4000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
API_URL=http://localhost:4000

DATABASE_URL="postgresql://postgres:postgres@localhost:5432/autopost?schema=public"
REDIS_URL="redis://localhost:6379"

JWT_SECRET="super-secret-jwt-key"
ENCRYPTION_KEY="0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef"
```

### 3. Setup Database Schema
Generate the Prisma Client and sync the database schema:
```bash
pnpm db:generate
pnpm db:push
```

---

## 🚀 Running the Application

### Option A: Pre-built Production Mode (Instant Startup, Zero Recompilation Delay)
```bash
# 1. Pre-build all packages and Next.js frontend
pnpm build

# 2. Start API server, worker, and Next.js frontend in parallel
pnpm start
```

### Option B: Hot-Reloading Development Mode
```bash
pnpm dev
```

The application services will run at:
- 🌐 **Web Dashboard:** [http://localhost:3000](http://localhost:3000)
- ⚙️ **API Server:** [http://localhost:4000/api/v1](http://localhost:4000/api/v1)
- ⚡ **Background Worker:** Running in node background process

---

## 📖 API & Engineering Documentation

For deep technical details on architecture, database schemas, OAuth flow, media pipelines, and security rules, refer to `autopost_saas_engineering_docs/`:

- [`01-PRD.md`](file:///c:/Users/devFiend/Desktop/Web%20Dev%20Projects/AutoPost/autopost_saas_engineering_docs/01-PRD.md) — Product Requirements
- [`02-ARCHITECTURE.md`](file:///c:/Users/devFiend/Desktop/Web%20Dev%20Projects/AutoPost/autopost_saas_engineering_docs/02-ARCHITECTURE.md) — System Architecture & Provider Interface
- [`03-DATABASE.md`](file:///c:/Users/devFiend/Desktop/Web%20Dev%20Projects/AutoPost/autopost_saas_engineering_docs/03-DATABASE.md) — Prisma Database Specification
- [`04-API-SPEC.md`](file:///c:/Users/devFiend/Desktop/Web%20Dev%20Projects/AutoPost/autopost_saas_engineering_docs/04-API-SPEC.md) — REST API Endpoints & Error Codes
- [`05-AUTH-OAUTH.md`](file:///c:/Users/devFiend/Desktop/Web%20Dev%20Projects/AutoPost/autopost_saas_engineering_docs/05-AUTH-OAUTH.md) — Auth & Social OAuth Rules
- [`06-MEDIA-PIPELINE.md`](file:///c:/Users/devFiend/Desktop/Web%20Dev%20Projects/AutoPost/autopost_saas_engineering_docs/06-MEDIA-PIPELINE.md) — Video Pipeline & Storage
- [`07-PUBLISHING-ENGINE.md`](file:///c:/Users/devFiend/Desktop/Web%20Dev%20Projects/AutoPost/autopost_saas_engineering_docs/07-PUBLISHING-ENGINE.md) — Worker Engine, Retries, & Idempotency

---

## 📜 License

MIT © 2026 AutoPost SaaS

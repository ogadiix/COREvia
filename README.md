# COREvia — Institutional Core Banking & Financial Intelligence Platform

<div align="center">

[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue?logo=typescript)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19.0-61dafb?logo=react)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.2-646CFF?logo=vite)](https://vitejs.dev/)
[![Express](https://img.shields.io/badge/Express-4.21-lightgrey?logo=express)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791?logo=postgresql)](https://www.postgresql.org/)
[![Drizzle ORM](https://img.shields.io/badge/Drizzle-ORM-C5F74F?logo=drizzle)](https://orm.drizzle.team/)
[![Gemini](https://img.shields.io/badge/Gemini_API-Server--Side-4285F4?logo=google)](https://ai.google.dev/)
[![Tests](https://img.shields.io/badge/Tests-15%20Suites%20%7C%20336%20Passing-brightgreen?logo=vitest)](#-automated-testing--quality-gates)
[![Bundle](https://img.shields.io/badge/Bundle-370_kB_Initial-success)](#-performance--route-level-code-splitting)
[![Docker](https://img.shields.io/badge/Docker-Multi--Stage-2496ED?logo=docker)](#-docker-containerization--production-deployment)
[![License](https://img.shields.io/badge/License-Proprietary-red)](#)

<p align="center">
  <strong>Next-Generation Institutional Core Banking & Financial Relationship Intelligence Operating System</strong><br/>
  Engineered for Indian Banking Regulatory Compliance (Simulated cKYC / RBI Patterns), Dynamic Relationship Twin Modeling, Maker-Checker Dual Control, Tamper-Evident SHA-256 Audit Chaining, and Autonomous AI Copilot Capabilities.
</p>

</div>

---

## 📑 Table of Contents

- [Executive Overview](#-executive-overview)
- [Implementation Scope: Real vs. Synthetic](#-implementation-scope-real-vs-synthetic)
- [System Architecture & Topology](#-system-architecture--topology)
- [Performance & Route-Level Code Splitting](#-performance--route-level-code-splitting)
- [Institutional Module Catalog](#-institutional-module-catalog)
  - [1. Core Banking & Cash Operations](#1-core-banking--cash-operations)
  - [2. Customer 360, KYB & Relationship Intelligence](#2-customer-360-kyb--relationship-intelligence)
  - [3. Lending, Credit & Trade Finance](#3-lending-credit--trade-finance)
  - [4. AI Decisioning, Copilot & Explainability](#4-ai-decisioning-copilot--explainability)
  - [5. Trust, Governance & Administration](#5-trust-governance--administration)
- [Technology Stack Matrix](#-technology-stack-matrix)
- [Project Directory Structure](#-project-directory-structure)
- [Quick Start Guide](#-quick-start-guide)
- [Docker Containerization & Deployment](#-docker-containerization--deployment)
- [Automated Testing & Quality Gates](#-automated-testing--quality-gates)
- [20-Step Canonical Demonstration Walkthrough](#-20-step-canonical-demonstration-walkthrough)
- [Available npm Scripts](#-available-npm-scripts)
- [Security, RBAC & Compliance Frameworks](#-security-rbac--compliance-frameworks)
- [License & Attribution](#-license--attribution)

---

## 📌 Executive Overview

**COREvia** is an institutional-grade core banking relationship management and transaction operating system engineered for commercial, retail, and corporate banking institutions. 

It provides high-throughput transaction clearing, strict Indian banking regulatory workflows (simulated cKYC, RBI statutory reporting, CTR/STR monitoring), intelligent document lifecycle processing, dynamic relationship twin graph topology, and contextual decisioning powered by server-side Google Gemini 3.8 Flash.

From front-office branch operations and KYC/KYB onboarding to back-office maker-checker approvals, treasury liquidity, lending underwriting, and automated regulatory reporting, COREvia delivers a unified, zero-trust banking environment with cryptographic auditability and sub-second lazy-loaded rendering.

> [!NOTE]
> **Data Environment**: All customer profiles, accounts, loans, KYC records, and relationship graphs in this repository utilize an institutional **synthetic banking dataset**. It does not connect to live banking networks or real customer accounts.

---

## ⚖️ Implementation Scope: Real vs. Synthetic

| Real Implemented Architecture | Synthetic & Simulated Scope |
|---|---|
| **Full-Stack TypeScript**: React 19 + Express.js 4 + Vite 6 | Synthetic customer profiles (e.g. Rahul Sharma, Kalyan Steels) |
| **Relational Database**: PostgreSQL 16 schema (58 banking tables via Drizzle ORM) | Simulated banking transaction ledgers & account numbers |
| **Enterprise RBAC & Security**: Role-based routing, CSRF, Helmet, IDOR defense | Simulated cKYC registry & UIDAI/PAN verification APIs |
| **Graph Intelligence**: Deterministic bounded BFS shortest-path & topology | Simulated payment clearing switch (UPI/IMPS/NEFT/RTGS rails) |
| **AI Copilot & Tool Calling**: Server-side Google Gemini 3.8 Flash proxy with strict RBAC | Synthetic KYC/KYB documents & collateral agreements |
| **Governance Engine**: Maker-checker dual-control approvals & SHA-256 audit chaining | Regulatory compliance aligned with RBI norms (simulated sandbox) |
| **Explainability Engine**: AI Decision Trace with evidence lineage & weight scoring | Governed human-in-the-loop review (Confirm / Reject / Execute) |
| **Code Splitting & Bundling**: React.lazy() route chunks (<380 kB initial entry) | Simulated live market FX rate feeds |

---

## 🏗️ System Architecture & Topology

```text
                             ┌───────────────────────────────────────────┐
                             │          Presentation Layer               │
                             │  React 19 • TypeScript • Vite • Tailwind  │
                             │   (Route-Split Modules < 380 kB Initial)  │
                             └─────────────────────┬─────────────────────┘
                                                   │ HTTPS / WSS
                                                   ▼
                             ┌───────────────────────────────────────────┐
                             │       Enterprise API Gateway (Express 4)  │
                             │   RBAC Auth • CSRF • Helmet • Rate Limits │
                             │  Idempotency Engine • Circuit Breakers   │
                             └──────────────┬────────────────────────┬───┘
                                            │                        │
                    ┌───────────────────────┴──────┐      ┌──────────┴─────────────────────┐
                    ▼                              ▼      ▼                                ▼
       ┌────────────────────────┐      ┌────────────────────────┐             ┌────────────────────────┐
       │ PostgreSQL 16 Database │      │ Google Gemini AI Proxy │             │ External Switch Mocks  │
       │  58 Relational Tables  │      │  Server-Side Isolated  │             │   UPI / cKYC / NEFT    │
       │    via Drizzle ORM     │      │   Tool Calling Engine  │             │   ISO 20022 Payloads   │
       └────────────────────────┘      └────────────────────────┘             └────────────────────────┘
                    ▲                              ▲
                    │                              │
                    └──────────────┬───────────────┘
                                   │
                     ┌─────────────┴──────────────┐
                     │ Audit & Governance Engine  │
                     │ Cryptographic SHA-256 Chain│
                     │  Maker-Checker Dual Action │
                     └────────────────────────────┘
```

---

## ⚡ Performance & Route-Level Code Splitting

COREvia implements enterprise route-level code splitting using `React.lazy()` and dynamic ESM imports to ensure fast initial page loads on branch terminals and mobile devices:

- **Initial Entry Bundle**: Shrunk from **4.87 MB** down to **370.82 kB** (gzip: **65.38 kB**) — a **92.4% reduction**.
- **On-Demand Module Chunks**: 32 operational modules and 5 modals/drawers are compiled into discrete, isolated chunks loaded strictly when requested.
- **Dedicated Vendor Bundles**: Third-party runtime dependencies are isolated into dedicated cache-stable chunks:
  - `vendor-react` (`react`, `react-dom`): 397 kB
  - `vendor-charts` (`recharts`, `d3-*`): 436 kB
  - `vendor-motion` (`framer-motion`): 131 kB
  - `vendor-icons` (`lucide-react`): 60 kB
- **Institutional Fallback**: Smooth transition UX via accessible `<ModuleLoadingFallback />` skeletons adhering to WCAG 2.1 AA standards.

---

## 🏛️ Institutional Module Catalog

The platform encompasses **32 specialized banking modules** categorized into 5 primary operating domains:

### 1. Core Banking & Cash Operations
- **Dashboard (`/dashboard`)**: Executive balance summary, pending maker-checker queues, transactional velocity, and alerts.
- **CASA & Term Deposits (`/accounts`)**: Current, Savings, FD, and RD ledgers with real-time balance calculations, lien marking, and status freezes.
- **Payments Switch (`/payments`)**: Simulated multi-rail payment engine supporting UPI, IMPS, NEFT, RTGS, and NACH with ISO 20022 formatting.
- **Maker-Checker (`/maker-checker`)**: Institutional dual-control authorization workspace enforcing segregation of duties.
- **Banking Operations (`/operations`)**: Cash management, vault positions, voucher reconciliation, and transaction exception handling.

### 2. Customer 360, KYB & Relationship Intelligence
- **Customer 360 & cKYC (`/customers`)**: Comprehensive customer master file, risk tiering, address verification, and regulatory flags.
- **Digital Onboarding (`/onboarding`)**: End-to-end customer onboarding workspace featuring automated KYC, document OCR, and risk scoring.
- **Household & Business Group 360 (`/groups`)**: Multi-entity relationship mapping across family units and corporate conglomerates with member privacy masking.
- **Relationship Graph (`/graph`)**: Deterministic bounded BFS shortest-path graph intelligence linking entities, accounts, and signatories.
- **Relationship Digital Twin (`/twin`)**: Dynamic event-driven state modeling tracking financial health, momentum, and churn propensity.
- **Customer Journey Orchestrator (`/journeys`)**: Governed multi-step lifecycle management state machine across 10 canonical banking templates.

### 3. Lending, Credit & Trade Finance
- **Lending & Credit Facilities (`/lending`)**: Loan origination, credit evaluation, collateral appraisal, EMI schedules, and delinquency monitoring.
- **Trade Finance (`/trade-finance`)**: Letters of Credit (LC), Bank Guarantees (BG), bill discounting, and regulatory documentation.
- **Products Catalog (`/products`)**: Institutional product master covering asset, liability, and treasury offerings with rate sheets.
- **Opportunity Pipeline & Radar (`/opportunities`, `/radar`)**: Proactive cross-sell detection and automated relationship expansion radar.

### 4. AI Decisioning, Copilot & Explainability
- **Server-Side Gemini Banking Copilot**: Contextual AI assistant providing portfolio summaries, credit analysis, and semantic queries without client-side API key leakage.
- **AI Decision Trace (`/decision-trace`)**: Deterministic evidence lineage engine explaining *"Why did COREvia recommend or flag this?"* with weighted contribution scores.
- **Relationship Strategy Simulator (`/simulator`)**: Non-destructive what-if sandbox evaluating the quantitative impact of up to 9 banking interventions before execution.
- **Controlled Banking Agent**: Autonomous relationship recovery agent strictly gated behind human-in-the-loop review (Propose → Confirm → Execute).
- **Document Intelligence Vault (`/documents`)**: AI-assisted document classification, data extraction, and tamper-evident storage.

### 5. Trust, Governance & Administration
- **Trust & Governance Center (`/governance`)**: Centralized compliance console featuring live cryptographic SHA-256 audit chaining verification.
- **Enterprise Administration (`/admin`)**: Administrative control plane for user lifecycle, RBAC roles, permission domains, session purging, and feature flags.
- **Enterprise Integration Gateway (`/integrations`)**: Circuit-breaker-protected API gateway managing enterprise adapters, webhooks, and replay protection.
- **Statutory Audit & Reporting (`/audit`)**: Automated regulatory reporting adhering to RBI guidelines (CTR, STR, CCR).
- **Enterprise Showcase (`/showcase`)**: Interactive demonstration center featuring canonical customer walkthroughs and traceability matrices.

---

## 💻 Technology Stack Matrix

| Domain | Technology | Version | Purpose |
|---|---|---|---|
| **Frontend Framework** | React | 19.0.0 | Component rendering, concurrent transitions, hooks |
| **Language** | TypeScript | 5.8.2 | Strict type safety, shared DTOs, domain models |
| **Build & Bundler** | Vite | 6.2.0 | ESM dev server, chunking, tree-shaking, CSS bundling |
| **Styling** | Tailwind CSS | 4.0.0 | Enterprise banking design system, dark/light themes |
| **Backend Framework** | Express.js | 4.21.2 | REST API, RBAC middleware, secure session management |
| **Runtime** | Node.js / tsx | v20 / v22 | High-performance asynchronous execution runtime |
| **Database** | PostgreSQL | 16.x | ACID-compliant relational persistence, JSONB support |
| **ORM & Migrations** | Drizzle ORM | 0.38.0 | Type-safe SQL schema definitions, migrations, Studio |
| **AI / LLM Engine** | Google Gemini API | 3.8 Flash | Server-side semantic synthesis, tool-calling agent |
| **Data Visualization** | Recharts & D3 | 2.15.0 | Financial charts, relationship topologies, graphs |
| **Animation** | Framer Motion | 12.0.0 | Accessible UI transitions, layout animations |
| **Containerization** | Docker & Compose | Multi-Stage | Production-ready Alpine Linux deployment |
| **Testing** | Vitest & Puppeteer | Native | 15 backend suites (336 tests) + UI acceptance audit |

---

## 📁 Project Directory Structure

```text
corevia-core-banking/
├── .github/
│   └── workflows/
│       └── ci.yml               # GitHub Actions CI (build, test, audit, Docker)
├── dist/                        # Production build outputs (client & server)
├── drizzle/                     # Drizzle ORM generated database migrations
├── src/
│   ├── ai/                      # Server-side Gemini AI service & tool bindings
│   ├── components/
│   │   ├── ai/                  # AI modals and assistant widgets
│   │   ├── auth/                # Login and authentication views
│   │   ├── common/              # Skeletons, Badges, Modals, Toasts, Tables
│   │   ├── copilot/             # Copilot slide-over drawer and workspaces
│   │   ├── documents/           # Document intelligence vault components
│   │   ├── graph/               # Bounded BFS relationship graph visualizers
│   │   ├── groups/              # Household & Business Group 360 views
│   │   ├── journeys/            # Customer journey orchestrator views
│   │   ├── layout/              # Header, Sidebar, SystemStatusBar
│   │   ├── modals/              # Transaction, Account, Lien modal dialogues
│   │   ├── modules/             # 32 lazy-loaded operational banking modules
│   │   ├── onboarding/          # Digital customer onboarding workflows
│   │   ├── portfolio-intelligence/ # Portfolio risk and segment analytics
│   │   ├── showcase/            # Enterprise demonstration showcase workspace
│   │   └── simulator/           # Strategy simulator what-if sandbox
│   ├── context/                 # AuthContext, ThemeContext, CopilotContext
│   ├── db/
│   │   ├── schema.ts            # Drizzle relational schema (58 tables)
│   │   └── seed.ts              # Institutional synthetic Indian banking data
│   ├── lib/                     # Motion provider, env validation, utilities
│   ├── middleware/              # RBAC, CSRF, Helmet, rate limiting
│   ├── routes/                  # Express REST API routes (/api/*)
│   ├── services/                # Core banking business logic services
│   ├── tests/                   # 15 automated test suites & acceptance audit
│   ├── App.tsx                  # Root application router with lazy Suspense
│   └── main.tsx                 # Client bootstrap entry point
├── Dockerfile                   # Production multi-stage Alpine Dockerfile
├── docker-compose.yml           # Multi-container orchestration (App + PostgreSQL)
├── package.json                 # Dependency definitions and scripts
├── tsconfig.json                # TypeScript compiler configuration
├── vite.config.ts               # Vite configuration with chunk splitting
└── README.md                    # Institutional platform documentation
```

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js**: `v20.x` or `v22.x LTS`
- **npm**: `v10+`
- **PostgreSQL**: `v16+` (or via Docker Compose)
- **Google Gemini API Key** (optional: server-side deterministic fallbacks exist when omitted)

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/ogadiix/COREvia.git
cd COREvia
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```
Configure your database connection and secrets:
```env
NODE_ENV=development
PORT=3000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/corevia
SESSION_SECRET=enterprise_session_secret_change_in_production
GEMINI_API_KEY=your_gemini_api_key_here
GEMINI_MODEL=gemini-3.8-flash
```

### 3. Setup Database Schema & Seed Data
```bash
# Push schema migrations to PostgreSQL
npm run db:migrate

# Seed institutional Indian banking sample personas, accounts, and loans
npm run seed
```

### 4. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser. Default credentials:
- **Administrator**: `admin@corevia.bank.in` / `Admin@12345`
- **Relationship Manager**: `rahul.rm@corevia.bank.in` / `Manager@12345`

---

## 🐳 Docker Containerization & Deployment

COREvia provides a production-hardened multi-stage Docker configuration:

```bash
# Start full stack (COREvia application + PostgreSQL 16)
npm run docker:up

# View container logs
docker compose logs -f app

# Tear down environment
npm run docker:down
```

### Multi-Stage Dockerfile Highlights:
- **Build Stage**: Uses `node:22-alpine` to compile TypeScript, build the Vite frontend, and package the Express backend with `esbuild`.
- **Runtime Stage**: Clean Alpine image containing only production dependencies, running as an unprivileged `corevia:nodejs` user (`UID 10001`).
- **Health Checks**: Automated HTTP container healthchecks verifying endpoint `/api/health`.

---

## 🧪 Automated Testing & Quality Gates

COREvia features an automated multi-tier verification harness executed prior to every release:

```bash
# Run all 15 backend automated test suites (336 assertions)
npm test

# Run TypeScript compilation and strict type-checking
npm run typecheck

# Run code style and linting checks
npm run lint

# Run headless UI acceptance and accessibility audit (Puppeteer)
npm run test:audit
```

### Test Suite Coverage (100% Passing):
1. **Core Banking Platform & RBAC Suite**: Authentication, IDOR prevention, Customer 360, Ledgers (18 tests).
2. **Relationship Graph & Network Intelligence**: Bounded BFS path finding, degree analytics (10 tests).
3. **Notifications & Intelligent Alerts**: Real-time dispatch, multi-channel queuing (9 tests).
4. **AI Decision Trace & Explainability (Phase 29)**: Evidence weighting, lineage tracking (20 tests).
5. **Relationship Strategy Simulator (Phase 30)**: Multi-action pipeline, what-if state comparison (21 tests).
6. **Controlled Banking Agent & Execution (Phase 31)**: Human-in-the-loop review, safety allowlist (15 tests).
7. **Relationship Value & Scenarios (Phase 32)**: Multidimensional scoring, delta analysis (22 tests).
8. **Customer Journey Orchestrator (Phase 33)**: 10 state machines, prerequisite gates (33 tests).
9. **Household & Business Group 360 (Phase 34)**: Member privacy masking, aggregated health (30 tests).
10. **Trust & Governance Center (Phase 35)**: Cryptographic SHA-256 chaining, health telemetry (47 tests).
11. **Banking Operations Workspace (Phase 36)**: Cash management, voucher reconciliation (20 tests).
12. **Advanced Portfolio Intelligence (Phase 37)**: Segment risk aggregation, concentration limits (24 tests).
13. **Enterprise Integration Gateway (Phase 38)**: Circuit breaker states, HMAC signatures (26 tests).
14. **Enterprise Administration & Governance (Phase 39)**: User lifecycle, self-deactivation protection (26 tests).
15. **Final Production Hardening & Release Gate (Phase 40)**: CORS allowlist, CSRF, zero credential exposure (15 tests).

---

## 🎬 20-Step Canonical Demonstration Walkthrough

Follow this governed sequence to experience the full breadth of COREvia:

1. **Authentication**: Navigate to `/login` — authenticate as Administrator (`admin@corevia.bank.in`) or RM (`rahul.rm@corevia.bank.in`).
2. **Enterprise Dashboard**: View `/` — inspect high-level portfolio KPIs, live pending approvals, and institutional notifications.
3. **Global Search**: Press `Cmd + K` (or `Ctrl + K`) — search for customer code `CUS-10482`, household `HH-10482`, or corporate entities.
4. **Customer 360 Profile**: Open `/customers/1` — explore Rahul Sharma's unified CASA, term deposits, and credit facilities.
5. **Relationship Health**: Select `/customers/1?tab=health` — review relationship longevity, churn risk indicators, and engagement trends.
6. **CORE Score**: Select `/customers/1?tab=core-score` — inspect multidimensional scoring across Capital, Operations, Relationship, and Ecosystem.
7. **Relationship Intelligence**: Select `/customers/1?tab=intelligence` — examine deterministic next-best actions and relationship momentum.
8. **Opportunity Radar**: Select `/customers/1?tab=radar` — explore cross-sell radar signals (e.g. Wealth Management, FX hedging).
9. **Signal Center**: Select `/customers/1?tab=signals` — review real-time dispute signals and automated compliance triggers.
10. **Relationship Graph**: Select `/customers/1?tab=graph` — explore bounded BFS relationship topology linking family members and corporate entities.
11. **Relationship Digital Twin**: Select `/customers/1?tab=twin` — visualize dynamic event-driven twin state evolution over time.
12. **Relationship Reviews**: Select `/customers/1?tab=reviews` — review scheduled and completed periodic relationship reviews.
13. **Contextual Copilot**: Open the Copilot drawer — query *"Explain the primary drivers behind Rahul Sharma's current CORE score"*.
14. **Human-Confirmed Action**: Review an autonomous recovery plan or simulated strategy action requiring explicit officer confirmation.
15. **Tamper-Evident Audit Trail**: Open `/governance` (Audit Explorer tab) — verify the SHA-256 cryptographic chain of the recorded action.
16. **Decision & Journey Outcomes**: Inspect completed customer lifecycle milestones and evidence links in `/journeys`.
17. **Portfolio Intelligence**: Open `/portfolio` — evaluate segment risk aggregation and branch-level performance metrics.
18. **Banking Operations**: Open `/operations` — review maker-checker dual authorization queues and reconciliation variances.
19. **Administration & Governance**: Open `/admin` and `/governance` — inspect safe AI configuration and live database health telemetry.
20. **Executive Analytics**: Open `/analytics` — review platform-wide financial liquidity and regulatory compliance reports.

---

## 🛠️ Available npm Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts server and client with hot reload via `tsx` |
| `npm run build` | Builds production client via Vite and bundles Node server via `esbuild` |
| `npm run start` | Runs compiled production server (`dist/server.cjs`) |
| `npm run typecheck` | Strict TypeScript compilation check across all client and server files |
| `npm run lint` | Runs TypeScript lint verification |
| `npm test` | Executes 15 backend automated test suites (336 assertions, 100% passing) |
| `npm run test:audit` | Runs headless Puppeteer UI acceptance and accessibility audit |
| `npm run db:generate` | Generates schema migration SQL files with Drizzle Kit |
| `npm run db:migrate` | Applies schema migrations to the target PostgreSQL database |
| `npm run db:seed` | Seeds synthetic Indian banking personas, accounts, and relationships |
| `npm run db:studio` | Launches Drizzle Studio GUI for visual database management |
| `npm run docker:build` | Builds production multi-stage Docker image |
| `npm run docker:up` | Starts full application and PostgreSQL stack via Docker Compose |
| `npm run docker:down` | Stops and removes Docker Compose containers and networks |

---

## 🔒 Security, RBAC & Compliance Frameworks

- **Simulated Regulatory Compliance**: Built aligned with Reserve Bank of India (RBI) procedural patterns for transaction auditing, simulated cKYC workflows, CTR/STR monitoring, and maker-checker dual authorization. Default environments run on synthetic data.
- **Strict Server-Side AI**: Gemini API keys never reach the client; queries are validated, sanitized, rate-limited, and executed server-side.
- **Defense in Depth**: Role-Based Access Control (Admin, Maker, Checker, Officer, Auditor) with IDOR prevention, CSRF mitigation, payload caps, and DTO allowlisting.
- **Tamper-Evident Audit Chains**: Every administrative, financial, and governance state change is sealed with a SHA-256 cryptographic hash chained to preceding transactions.
- **Zero Secrets in Source Control**: Automated environment variable validation ensures production secrets and credentials are never exposed via UI or API telemetry.
- **Disaster Recovery & Operations**: See [DISASTER_RECOVERY.md](DISASTER_RECOVERY.md), [OPERATIONS.md](OPERATIONS.md), and [UML.md](UML.md) for architectural models and operational runbooks.

---

## 📄 License & Attribution

Designed and maintained for enterprise banking operations.  
© 2026 COREvia Systems. All rights reserved.

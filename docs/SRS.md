# Software Requirements Specification (SRS)
## Basil Thomas Interactive Claw-Machine Portfolio

| Field | Value |
|---|---|
| **Document standard** | IEEE 830 section organization |
| **Version** | 1.1 (Updated Baseline) |
| **Prepared** | 21 December 2026 |
| **Repository** | `https://github.com/basilthomasx/claw-portfolio` |
| **Status** | Verified baseline derived from inspected repository (`client/`, `server/`, `ai-service/`) |

> A formatted PDF version of this specification (including system architecture & sequence diagrams) is available at [Basil_Thomas_Claw_Portfolio_SRS.pdf](./Basil_Thomas_Claw_Portfolio_SRS.pdf).

---

## 1. Introduction

### 1.1 Purpose
This SRS defines the requirements for the **Basil Thomas Interactive Claw-Machine Portfolio**: a full-screen browser-based portfolio using an interactive mechanical claw machine, its Node.js/Express + Prisma modular-monolith backend foundation, and its Python + FastAPI AI Portfolio Market Evaluator microservice.

### 1.2 Product Scope
- **`client/`** — React 19 + Vite + Tailwind CSS + GSAP interactive claw-machine portfolio with 8 hanging cargo boxes (`Home`, `About`, `Skills`, `Projects`, `Experience`, `Currently Building`, `Research`, `Contact`), procedural Web Audio API sound effects, mouse-tracked glowing typography, kraft-paper dossier modals, and the AI Portfolio Market Evaluator modal.
- **`server/`** — Node.js + Express modular monolith under `/api/v1` with Prisma PostgreSQL connectivity, Helmet/CORS security, Zod validation, centralized error handling, health probes, and AI evaluator proxy routes.
- **`ai-service/`** — Python + FastAPI AI Market Evaluator microservice that compares Basil Thomas's verified portfolio facts against any target role and mandatory job description using word-boundary requirement extraction (plus optional Gemini JSON synthesis when `GEMINI_API_KEY` is configured).

## 2. Overall Description
- **User Classes:** Visitors / Recruiters (public portfolio browsing and AI market evaluation) and Portfolio Owner / Developer (content updates, environment configuration, deployment).
- **Operating Environment:** Evergreen browsers with ES modules & Web Audio API; Node.js runtime (`server/` on port `5000`); PostgreSQL via Prisma v6; Python 3.11+ (`ai-service/` on port `8000`).
- **Design Constraints:** Warm off-white (`#EFECE6`), bright orange (`#FF5400`), cream (`#FAF6EE`), mustard/tan (`#CCA46E`), and black (`#121214`) editorial palette; full-screen `100svh` layout; strictly verified portfolio data with zero fabricated metrics.

## 3. External Interfaces
- **Express API (`/api/v1`):** `GET /api/v1/health`, `GET /api/v1/health/db`, `GET /api/v1/ai/health`, `GET /api/v1/ai/evaluate/roles`, `POST /api/v1/ai/evaluate`.
- **FastAPI AI Service:** `GET /health`, `GET /api/v1/evaluate/roles`, `POST /api/v1/evaluate` (`target_role`, mandatory `job_description` 10–3000 chars).

## 4. Functional Requirements Summary
- **Portfolio Presentation (`FR-001`–`FR-012`):** Full-screen claw stage, 8 selectable boxes, GSAP mechanical grab/lift/return sequence with `isOperating` guard, keyboard & HUD controls, glowing blob `PORTFOLIO` typography, Web Audio sound toggle, and verified Basil Thomas content across all 8 modals.
- **Backend Foundation (`FR-020`–`FR-025`):** Versioned `/api/v1` REST API, server & PostgreSQL health checks, 404/error handling, graceful shutdown.
- **AI Market Evaluator (`FR-030`–`FR-036`):** Dedicated `AI EVALUATOR` modal, free-text target role + mandatory job description, word-boundary matching (preventing false positives), honest `0%` / `Low / Outside Domain` reporting for unrelated domains, and clear outage status handling.
- **Local-Only Dev Admin (`FR-040`–`FR-043`):** Development-only visual editor at `http://localhost:5173/admin` (tree-shaken out of production builds) backed by dev-only `/api/v1/admin/*` routes (`GET /portfolio`, `POST/PUT/DELETE /projects`, `PUT /profile`) writing validated changes directly to `client/src/data/portfolio.json` with zero public login page.

## 5. Non-Functional Requirements (`NFR-001`–`NFR-010`)
Performance (ref-based CSS custom properties for `mousemove`, GSAP cleanup on unmount), Reliability, Security (Helmet, CORS, 10kb body limits, Zod validation, server-side secrets), Privacy, Accessibility, Compatibility, Maintainability, Data Integrity (`0–100` bounded scores), Usability, and Observability.

## 6. Verification & Acceptance Criteria
- `client/`: `npm run build` passes with zero errors.
- `server/`: `npm test` passes 7/7 tests (health, 404, malformed JSON, Helmet headers, AI validation).
- `ai-service/`: `python -m pytest -v` passes 5/5 tests (health, roles, mandatory JD validation, custom JD scoring, non-tech `nurse` regression).
- No `.env` files or secrets committed to Git.

## 7. Out of Scope (Current Baseline)
PostgreSQL portfolio domain schema & migrations, admin authentication/dashboard, AI-based milk quality analysis for God's Own Dairy (future scope), and production cloud hosting/SLA.

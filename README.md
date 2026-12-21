# Basil Thomas — Interactive Claw-Machine Portfolio

An interactive personal portfolio built with the **PERN stack** and a **Python + FastAPI AI Portfolio Market Evaluator**, featuring a realistic GSAP-driven mechanical claw machine as the central navigation experience.

## Documentation
- **IEEE 830 Software Requirements Specification (PDF):** [docs/Basil_Thomas_Claw_Portfolio_SRS.pdf](./docs/Basil_Thomas_Claw_Portfolio_SRS.pdf)
- **SRS Summary (Markdown):** [docs/SRS.md](./docs/SRS.md)

## Architecture & Project Structure
```text
claw-portfolio/
├── client/                     # React 19 + Vite + Tailwind CSS + GSAP frontend
│   └── src/
│       ├── components/claw/    # ClawMachine, ClawRig, HangingBox
│       ├── components/modals/  # BoxContentModal (8 sections), AiAssistantModal (Market Evaluator)
│       ├── data/               # portfolioData.js (centralized verified portfolio data)
│       └── utils/              # soundEffects.js (Web Audio API)
├── server/                     # Node.js + Express + Prisma modular monolith (/api/v1)
│   ├── src/
│   │   ├── config/             # env.js, database.js (PostgreSQL + Prisma)
│   │   ├── middleware/         # errorHandler, notFound, requestLogger, validateRequest (Zod)
│   │   ├── modules/health/     # GET /api/v1/health, GET /api/v1/health/db
│   │   └── modules/ai/         # GET /api/v1/ai/health, POST /api/v1/ai/evaluate
│   ├── prisma/schema.prisma
│   └── tests/
├── ai-service/                 # Python + FastAPI AI Portfolio Market Evaluator
│   ├── app/                    # main.py, evaluator.py, knowledge.py
│   └── tests/
└── docs/                       # IEEE 830 SRS (PDF + Markdown)
```

## Running Locally (3 Terminals)

### 1. Python FastAPI AI Service (port `8000`)
```powershell
cd ai-service
python -m venv .venv
.\.venv\Scripts\pip install -r requirements.txt
.\.venv\Scripts\uvicorn app.main:app --reload --port 8000
```

### 2. Express Backend (port `5000`)
```powershell
cd server
copy .env.example .env
npm install
npm run prisma:generate
npm run dev
```

### 3. React + Vite Frontend (port `5173`)
```powershell
cd client
npm install
npm run dev
```

Open `http://localhost:5173/` in your browser. Click any hanging cargo box (or use `←`/`→` + `Space`) to operate the claw, or click **AI EVALUATOR** in the top-right header to benchmark the portfolio against any job description.

## Running Tests
```powershell
# Backend tests
cd server && npm test

# AI service tests
cd ai-service && .\.venv\Scripts\python.exe -m pytest -v

# Frontend production build
cd client && npm run build
```

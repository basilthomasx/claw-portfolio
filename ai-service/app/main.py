import os
from datetime import datetime, timezone
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

from app.evaluator import evaluate_portfolio, get_available_roles

load_dotenv()

app = FastAPI(
    title="Basil Thomas Portfolio — AI Market Evaluator Service",
    version="1.0.0",
    description="Grounded portfolio market evaluator microservice.",
)

cors_origins = [
    origin.strip()
    for origin in os.getenv("CORS_ORIGINS", "http://localhost:5000,http://localhost:5173").split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=cors_origins,
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)


class EvaluateRequest(BaseModel):
    target_role: str = Field(..., min_length=1, max_length=120, description="Target job role title")
    job_description: str = Field(
        ...,
        min_length=10,
        max_length=3000,
        description="Mandatory job description / requirements to evaluate against",
    )


@app.get("/health")
async def health():
    return {
        "success": True,
        "data": {
            "service": "ai-service",
            "status": "up",
            "mode": "llm-evaluated" if os.getenv("GEMINI_API_KEY", "").strip() else "jd-grounded",
            "environment": os.getenv("ENV", "development"),
            "timestamp": datetime.now(timezone.utc).isoformat(),
        },
    }


@app.get("/api/v1/evaluate/roles")
async def evaluation_roles():
    return {
        "success": True,
        "data": {
            "roles": get_available_roles(),
        },
    }


@app.post("/api/v1/evaluate")
async def evaluate(payload: EvaluateRequest):
    result = await evaluate_portfolio(
        target_role=payload.target_role.strip(),
        job_description=payload.job_description.strip(),
    )
    return {
        "success": True,
        "data": result,
    }

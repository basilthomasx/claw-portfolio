from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_health_endpoint():
    res = client.get("/health")
    assert res.status_code == 200
    body = res.json()
    assert body["success"] is True
    assert body["data"]["service"] == "ai-service"
    assert body["data"]["status"] == "up"


def test_evaluate_roles():
    res = client.get("/api/v1/evaluate/roles")
    assert res.status_code == 200
    roles = res.json()["data"]["roles"]
    assert any(r["id"] == "fullstack" for r in roles)
    assert any(r["id"] == "ai-engineer" for r in roles)


def test_evaluate_requires_job_description():
    res = client.post("/api/v1/evaluate", json={"target_role": "Full-Stack Developer", "job_description": ""})
    assert res.status_code == 422


def test_evaluate_custom_job_description():
    res = client.post(
        "/api/v1/evaluate",
        json={
            "target_role": "Full-Stack Developer",
            "job_description": "Looking for React, Node.js, PostgreSQL, TypeScript, and Docker experience.",
        },
    )
    assert res.status_code == 200
    data = res.json()["data"]
    assert data["overallScore"] == 60
    assert any(b["skill"] == "TypeScript" and b["status"] == "missing" for b in data["skillMatchBreakdown"])


def test_evaluate_nurse_does_not_false_match_ai_from_explain():
    nurse_jd = (
        "• Documentation & coordination: Keep accurate health records/EHR charts, join doctor rounds, "
        "and coordinate with specialists.\n"
        "• Education & advocacy: Explain treatments, discharge steps, and home care to patients and families "
        "while offering emotional support."
    )
    res = client.post(
        "/api/v1/evaluate",
        json={"target_role": "nurse", "job_description": nurse_jd},
    )
    assert res.status_code == 200
    data = res.json()["data"]
    assert data["overallScore"] == 0
    assert data["readinessLabel"] == "Low / Outside Domain"
    assert not any(b["skill"] == "AI / LLM Integration" for b in data["skillMatchBreakdown"])
    assert not any("TypeScript" in r for r in data["recommendations"])

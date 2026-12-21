"""
AI Portfolio Evaluator — compares Basil Thomas's verified portfolio
against a mandatory job description and target role.
"""

import json
import os
import re
from typing import Any, Dict, List, Optional
import httpx

from app.knowledge import KNOWLEDGE_CHUNKS

# Verified portfolio capabilities mapped strictly to real evidence in Basil's work
PORTFOLIO_EVIDENCE: Dict[str, str] = {
    "react": "React.js across God's Own Dairy, ReLive, Wi-Fi Shop Tracker, PlaySphere, and this portfolio",
    "node": "Node.js & Express.js backend APIs in God's Own Dairy, Wi-Fi Shop Tracker, PlaySphere, and this portfolio",
    "express": "Express.js REST APIs in God's Own Dairy, Wi-Fi Shop Tracker, PlaySphere, and this portfolio",
    "postgresql": "PostgreSQL relational schemas in God's Own Dairy, Wi-Fi Shop Tracker, and PlaySphere",
    "tailwind": "Tailwind CSS UI styling in this interactive portfolio",
    "javascript": "Modern JavaScript (ES Modules) across frontend and backend applications",
    "python": "Python + FastAPI microservice in this portfolio's AI Intelligence Engine",
    "fastapi": "FastAPI REST microservice in ai-service/",
    "ai": "Llama AI chatbot & sentiment analysis with recovery-history context in ReLive; FastAPI AI engine here",
    "llm": "Llama AI integration in ReLive and optional Gemini synthesis in this AI service",
    "chatbot": "Interactive recovery chatbot in ReLive",
    "sentiment": "Emotional/sentiment analysis with recovery-history context in ReLive",
    "3d": "Interactive 3D Christmas tree in Magnificat (christmusicsociety.com)",
    "gsap": "GSAP mechanical claw timeline animations in this portfolio",
    "ui": "Website design, UI/UX wireframing, and requirement gathering (Care-Connect, Gym Management, Magnificat)",
    "design": "Designer & Assistant Developer positioning; website design for Care-Connect and Gym Management System",
    "rest": "RESTful API architecture (/api/v1) in PERN projects and this Express backend",
    "pwa": "Progressive Web Application (PWA) implementation in Wi-Fi Shop Tracker",
    "payments": "Razorpay payment integration in PlaySphere and subscription payments in God's Own Dairy",
    "maps": "OpenStreetMap and Leaflet geospatial venue discovery in PlaySphere",
    "c": "Low-level C programming compiled to WebAssembly via Emscripten (Pixel Image Generator)",
    "wasm": "WebAssembly (Wasm) image processing in Pixel Image Generator",
    "git": "Git & GitHub version control (github.com/basilthomasx, ReLive repository)",
    "auth": "Role-based access (customer/admin/staff) in God's Own Dairy; participant/admin auth in Magnificat",
    "prisma": "Prisma ORM setup in this portfolio's Express backend",
    "requirements": "Client requirement gathering and expectation alignment for Care-Connect under Synbyte Technologies",
    "client_delivery": "Client project collaboration under Synbyte Technologies (Care-Connect, ReLive, Gym Management, Wi-Fi Shop Tracker)",
    "ecommerce": "Dairy e-commerce, subscriptions, and Razorpay checkout flows across God's Own Dairy and PlaySphere",
    "analytics": "Financial dashboard & monthly summaries in Wi-Fi Shop Tracker; dashboard analytics in Gym Management System",
}

# Word-boundary skill catalog (both verifiable portfolio skills and common market requirements)
SKILL_CATALOG = [
    # Portfolio-verifiable tech & design skills
    ("react", "React.js", [r"react(?:\.js|js)?"]),
    ("node", "Node.js", [r"node(?:\.js|js)?"]),
    ("express", "Express.js", [r"express(?:\.js|js)?"]),
    ("postgresql", "PostgreSQL / SQL", [r"postgresql", r"postgres", r"sql"]),
    ("javascript", "JavaScript", [r"javascript", r"ecmascript"]),
    ("tailwind", "Tailwind CSS", [r"tailwind(?:\s*css)?"]),
    ("python", "Python", [r"python"]),
    ("fastapi", "FastAPI", [r"fastapi"]),
    ("ai", "AI / LLM Integration", [r"ai", r"artificial\s+intelligence", r"llm", r"llms", r"genai", r"generative\s+ai", r"llama", r"openai", r"gemini"]),
    ("chatbot", "Chatbots & Conversational AI", [r"chatbot", r"chatbots", r"conversational\s+ai"]),
    ("sentiment", "Sentiment / NLP Analysis", [r"sentiment\s+analysis", r"nlp", r"natural\s+language"]),
    ("gsap", "Motion & GSAP Animations", [r"gsap", r"web\s+animations?"]),
    ("3d", "Interactive 3D Web", [r"3d", r"three\.js", r"webgl"]),
    ("ui", "UI / UX & Web Design", [r"ui/ux", r"ui\s+design", r"ux\s+design", r"website\s+design", r"wireframing"]),
    ("rest", "RESTful APIs", [r"rest(?:\s+api|ful)?", r"apis?"]),
    ("pwa", "Progressive Web Apps (PWA)", [r"pwa", r"progressive\s+web\s+app"]),
    ("auth", "Authentication & Role-Based Access", [r"authentication", r"authorization", r"rbac", r"jwt", r"oauth", r"sign[\s-]?in"]),
    ("payments", "Payment Gateway Integration", [r"razorpay", r"stripe", r"payment\s+gateway", r"payments?"]),
    ("maps", "Maps / Geospatial (Leaflet / OSM)", [r"leaflet", r"openstreetmap", r"geospatial", r"google\s+maps"]),
    ("wasm", "WebAssembly / C", [r"webassembly", r"wasm", r"emscripten"]),
    ("git", "Git & GitHub", [r"git", r"github", r"version\s+control"]),
    ("prisma", "Prisma ORM", [r"prisma"]),
    ("requirements", "Requirement Gathering & Client Discovery", [r"requirement\s+gathering", r"client\s+requirements", r"stakeholder\s+alignment"]),
    ("ecommerce", "E-Commerce Workflows", [r"e-?commerce", r"subscriptions?", r"order\s+management"]),
    ("analytics", "Dashboard Analytics & Reporting", [r"dashboard\s+analytics", r"financial\s+dashboard", r"monthly\s+summaries"]),
    # Common market requirements NOT currently evidenced in Basil's portfolio
    ("typescript", "TypeScript", [r"typescript"]),
    ("nextjs", "Next.js", [r"next\.js", r"nextjs"]),
    ("docker", "Docker & Containers", [r"docker", r"containers?", r"containerization"]),
    ("kubernetes", "Kubernetes", [r"kubernetes", r"k8s"]),
    ("cicd", "CI/CD Pipelines", [r"ci/cd", r"cicd", r"github\s+actions", r"jenkins"]),
    ("cloud", "Cloud Platforms (AWS / GCP / Azure)", [r"aws", r"gcp", r"azure", r"cloud\s+infrastructure", r"terraform"]),
    ("testing", "Automated Testing (Jest / Vitest / Playwright)", [r"jest", r"vitest", r"playwright", r"cypress", r"unit\s+testing", r"automated\s+testing", r"e2e\s+testing"]),
    ("redis", "Redis / Caching / Queues", [r"redis", r"rabbitmq", r"kafka", r"bullmq"]),
    ("rag", "Vector DBs & Semantic RAG", [r"rag", r"pgvector", r"pinecone", r"vector\s+database", r"embeddings"]),
    ("java", "Java / Spring Boot", [r"java", r"spring\s+boot"]),
    ("csharp", "C# / .NET", [r"c#", r"\.net", r"dotnet"]),
    ("golang", "Go (Golang)", [r"golang"]),
    ("mobile_native", "Native Mobile (React Native / Flutter / Swift / Kotlin)", [r"react\s+native", r"flutter", r"swift", r"kotlin", r"ios", r"android\s+sdk"]),
    ("figma", "Figma Design Systems", [r"figma", r"design\s+system"]),
    ("crm_pipeline", "CRM & Sales Pipeline", [r"crm", r"salesforce", r"hubspot", r"sales\s+pipeline", r"lead\s+generation", r"quota", r"b2b\s+sales"]),
    # Non-software / clinical / domain requirements
    ("clinical_ehr", "Clinical EHR / Health Records", [r"ehr", r"emr", r"health\s+records", r"medical\s+records", r"patient\s+charts?"]),
    ("clinical_care", "Clinical Patient Care & Treatments", [r"patients?", r"treatments?", r"discharge", r"home\s+care", r"doctor\s+rounds", r"nursing", r"nurse", r"clinical", r"medication", r"vital\s+signs", r"triage", r"bedside"]),
    ("accounting_finance", "Accounting / CPA / Bookkeeping", [r"accounting", r"cpa", r"gaap", r"tax\s+filing", r"audit", r"ledger", r"payroll"]),
    ("legal_compliance", "Legal / Regulatory Practice", [r"litigation", r"paralegal", r"legal\s+counsel", r"contract\s+law", r"bar\s+admission"]),
]

RECOMMENDATION_HINTS: Dict[str, str] = {
    "typescript": "Add TypeScript to PlaySphere or a core PERN project to match TypeScript requirements.",
    "docker": "Add Dockerfiles and a docker-compose.yml for your PERN + FastAPI stack.",
    "cicd": "Set up GitHub Actions CI workflows for automated builds and tests.",
    "testing": "Add automated unit/E2E tests (Vitest, Playwright, or Jest) and link them in project READMEs.",
    "cloud": "Deploy live demos on a cloud platform (AWS, GCP, Render, or Railway) and document architecture.",
    "rag": "Upgrade this AI service or ReLive with pgvector embeddings to demonstrate vector RAG.",
    "figma": "Publish Figma wireframes and design tokens alongside Care-Connect and Magnificat.",
    "mobile_native": "Build a React Native / Expo companion app for PlaySphere to add native mobile proof.",
}


def get_available_roles() -> List[Dict[str, str]]:
    return [
        {"id": "fullstack", "label": "Full-Stack Developer (PERN / Modern Web)"},
        {"id": "ai-engineer", "label": "AI-Integrated Software Engineer"},
        {"id": "frontend", "label": "Frontend & UI/Interaction Engineer"},
        {"id": "backend", "label": "Backend Software Engineer"},
    ]


def _matches_word_boundary(text: str, pattern: str) -> bool:
    return re.search(rf"(?<![a-z0-9]){pattern}(?![a-z0-9])", text, flags=re.IGNORECASE) is not None


def _extract_jd_clauses(job_description: str) -> List[str]:
    """Splits a job description into clean requirement bullets/clauses."""
    raw_lines = re.split(r"[\r\n]+", job_description)
    clauses: List[str] = []
    for line in raw_lines:
        cleaned = re.sub(r"^[\s•\-\*\d\.\)]+", "", line).strip()
        if len(cleaned) >= 12:
            clauses.append(cleaned)
    if not clauses:
        for sentence in re.split(r"(?<=[.!?])\s+", job_description.strip()):
            s = sentence.strip()
            if len(s) >= 12:
                clauses.append(s)
    return clauses[:8]


def _extract_requirements_from_jd(target_role: str, job_description: str) -> List[Dict[str, str]]:
    combined_for_skills = f"{target_role}\n{job_description}"
    extracted: List[Dict[str, str]] = []
    seen_keys = set()

    for key, label, patterns in SKILL_CATALOG:
        if any(_matches_word_boundary(combined_for_skills, pat) for pat in patterns):
            if key not in seen_keys:
                seen_keys.add(key)
                extracted.append({"key": key, "label": label})

    # Also inspect individual JD bullets so domain-specific requirements not in SKILL_CATALOG
    # are never silently ignored (prevents inflated 100% scores on unrelated roles).
    clauses = _extract_jd_clauses(job_description)
    unmatched_clause_count = 0
    for clause in clauses:
        clause_matched_known_skill = any(
            any(_matches_word_boundary(clause, pat) for pat in patterns)
            for _key, _label, patterns in SKILL_CATALOG
        )
        if not clause_matched_known_skill and unmatched_clause_count < 4:
            unmatched_clause_count += 1
            short_label = clause.split(":")[0].strip() if ":" in clause else clause[:64].rstrip(".,;")
            if len(short_label) > 64:
                short_label = short_label[:61].rstrip() + "..."
            extracted.append(
                {
                    "key": f"jd_requirement_{unmatched_clause_count}",
                    "label": short_label,
                }
            )

    return extracted


async def _try_gemini_full_evaluation(
    target_role: str,
    job_description: str,
) -> Optional[Dict[str, Any]]:
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not api_key:
        return None

    portfolio_facts = "\n".join(f"- {c['title']}: {c['content']}" for c in KNOWLEDGE_CHUNKS)
    prompt = (
        "You are a strict, honest technical hiring evaluator comparing Basil Thomas's verified portfolio "
        "against a specific target role and job description.\n"
        "RULES:\n"
        "1. Use ONLY the verified portfolio facts below. Never invent experience, degrees, or skills.\n"
        "2. If the role/JD is outside software engineering, web design, or AI (e.g., nursing, accounting, law), "
        "give an honest low score (0-20) and clearly state the domain mismatch.\n"
        "3. Return ONLY valid JSON with these exact keys:\n"
        "{\n"
        '  "overallScore": <int 0-100>,\n'
        '  "readinessLabel": "<Strong Alignment | Competitive Foundation | Targeted Upskilling Needed | Low / Outside Domain>",\n'
        '  "summary": "<2-3 sentence honest executive summary>",\n'
        '  "skillMatchBreakdown": [{"skill": "...", "status": "matched"|"missing", "evidence": "..."}],\n'
        '  "strengths": ["..."],\n'
        '  "gaps": ["..."],\n'
        '  "recommendations": ["..."]\n'
        "}\n\n"
        f"Target Role: {target_role}\n"
        f"Job Description:\n{job_description}\n\n"
        f"Verified Portfolio Facts:\n{portfolio_facts}"
    )

    url = (
        "https://generativelanguage.googleapis.com/v1beta/models/"
        f"gemini-2.0-flash:generateContent?key={api_key}"
    )
    try:
        async with httpx.AsyncClient(timeout=15.0) as client:
            res = await client.post(
                url,
                json={
                    "contents": [{"parts": [{"text": prompt}]}],
                    "generationConfig": {"responseMimeType": "application/json"},
                },
            )
            if res.status_code == 200:
                data = res.json()
                raw_text = (
                    data.get("candidates", [{}])[0]
                    .get("content", {})
                    .get("parts", [{}])[0]
                    .get("text", "")
                    .strip()
                )
                parsed = json.loads(raw_text)
                if isinstance(parsed.get("overallScore"), (int, float)) and isinstance(
                    parsed.get("skillMatchBreakdown"), list
                ):
                    return {
                        "targetRole": target_role,
                        "overallScore": max(0, min(100, int(round(parsed["overallScore"])))),
                        "readinessLabel": str(parsed.get("readinessLabel", "Evaluated")),
                        "summary": str(parsed.get("summary", "")),
                        "mode": "llm-evaluated",
                        "skillMatchBreakdown": parsed.get("skillMatchBreakdown", []),
                        "strengths": parsed.get("strengths", []),
                        "gaps": parsed.get("gaps", []),
                        "recommendations": parsed.get("recommendations", [])[:4],
                    }
    except Exception:
        return None
    return None


async def evaluate_portfolio(
    target_role: str,
    job_description: str,
) -> Dict[str, Any]:
    cleaned_role = (target_role or "Target Role").strip()
    cleaned_jd = job_description.strip()

    # 1. Prefer full Gemini JSON evaluation if GEMINI_API_KEY is configured
    llm_result = await _try_gemini_full_evaluation(cleaned_role, cleaned_jd)
    if llm_result:
        return llm_result

    # 2. Deterministic word-boundary JD evaluator (strictly grounded, zero false positives)
    requirements = _extract_requirements_from_jd(cleaned_role, cleaned_jd)

    breakdown: List[Dict[str, str]] = []
    strengths: List[str] = []
    gaps: List[str] = []
    recommendations: List[str] = []
    matched_count = 0

    for req in requirements:
        key = req["key"]
        evidence = PORTFOLIO_EVIDENCE.get(key)
        if evidence:
            matched_count += 1
            breakdown.append({"skill": req["label"], "status": "matched", "evidence": evidence})
            strengths.append(f"{req['label']}: {evidence}.")
        else:
            breakdown.append(
                {
                    "skill": req["label"],
                    "status": "missing",
                    "evidence": "Not evidenced in Basil Thomas's current portfolio.",
                }
            )
            gaps.append(f"{req['label']} is required in this job description but is not evidenced in the portfolio.")
            if key in RECOMMENDATION_HINTS and RECOMMENDATION_HINTS[key] not in recommendations:
                recommendations.append(RECOMMENDATION_HINTS[key])

    total = len(requirements)
    if total == 0:
        overall_score = 0
        readiness = "Low / Outside Domain"
        summary = (
            f"No verifiable software, design, or AI requirements from Basil Thomas's portfolio matched "
            f"the provided '{cleaned_role}' job description (0% alignment)."
        )
        gaps.append(
            f"The '{cleaned_role}' job description does not align with Basil Thomas's software engineering, "
            "full-stack web, UI design, and AI integration portfolio."
        )
    else:
        overall_score = round((matched_count / total) * 100)
        if overall_score >= 75:
            readiness = "Strong Alignment"
        elif overall_score >= 50:
            readiness = "Competitive Foundation"
        elif overall_score >= 25:
            readiness = "Targeted Upskilling Needed"
        else:
            readiness = "Low / Outside Domain"

        if matched_count == 0:
            summary = (
                f"Your portfolio matches 0 of {total} requirements extracted from this '{cleaned_role}' "
                f"job description (0% alignment). Basil Thomas's portfolio is focused on Full-Stack Web "
                f"Development (PERN), UI Design, and AI Integration rather than '{cleaned_role}'."
            )
        else:
            summary = (
                f"Evaluated directly against the provided '{cleaned_role}' job description: "
                f"your portfolio matches {matched_count} of {total} extracted requirements ({overall_score}% alignment)."
            )

    if not recommendations:
        if overall_score < 25:
            recommendations = [
                f"This '{cleaned_role}' role falls outside Basil's software development, design, and AI portfolio.",
                "Try evaluating against Full-Stack, Frontend, Backend, AI Engineering, or UI/UX job descriptions for relevant gap analysis.",
                "If pivoting into this domain, add domain-specific certifications, projects, or experience to the portfolio.",
            ]
        elif gaps:
            top_missing = [b["skill"] for b in breakdown if b["status"] == "missing"][:3]
            recommendations = [
                f"Add demonstrable project proof for: {', '.join(top_missing)}.",
                "Highlight matching client deliveries (Care-Connect, ReLive, Magnificat, Gym Management, Wi-Fi Shop Tracker) in your application.",
            ]
        else:
            recommendations = [
                "Strong requirement coverage — link live demos and GitHub repositories directly in your application.",
                "Quantify technical outcomes and architecture trade-offs for your top matching projects.",
            ]

    return {
        "targetRole": cleaned_role,
        "overallScore": overall_score,
        "readinessLabel": readiness,
        "summary": summary,
        "mode": "jd-grounded",
        "skillMatchBreakdown": breakdown,
        "strengths": strengths,
        "gaps": gaps,
        "recommendations": recommendations[:4],
    }

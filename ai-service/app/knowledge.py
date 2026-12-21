"""
Grounded portfolio knowledge base for Basil Thomas.
All facts match the verified portfolio data with zero invented metrics or claims.
"""

KNOWLEDGE_CHUNKS = [
    {
        "id": "identity",
        "section_id": "home",
        "section_label": "01 / HOME",
        "title": "Basil Thomas — Identity & Overview",
        "keywords": [
            "basil", "thomas", "who", "about", "role", "designer", "developer",
            "assistant", "profile", "overview", "introduce", "bio", "interest",
        ],
        "content": (
            "Basil Thomas is a Designer & Assistant Developer focused on Full-Stack Development, "
            "AI Integration, Software Engineering, and Research and Innovation."
        ),
    },
    {
        "id": "education",
        "section_id": "about",
        "section_label": "02 / ABOUT ME",
        "title": "Education & Academic Background",
        "keywords": [
            "education", "degree", "college", "university", "mca", "bca",
            "christ", "calicut", "study", "qualification", "academic",
        ],
        "content": (
            "Basil Thomas holds a Master of Computer Applications (MCA) from Christ University "
            "and a Bachelor of Computer Applications (BCA) from the University of Calicut."
        ),
    },
    {
        "id": "skills",
        "section_id": "skills",
        "section_label": "03 / SKILLS & TECH",
        "title": "Technical Skills & Tool Kit",
        "keywords": [
            "skill", "skills", "tech", "stack", "technology", "pern", "react",
            "node", "express", "postgres", "postgresql", "tailwind", "vite", "pwa",
            "ai", "llama", "c", "wasm", "webassembly", "emscripten", "razorpay",
            "leaflet", "openstreetmap", "gsap", "design", "ui", "ux",
        ],
        "content": (
            "Basil's technical skills span: Full-Stack Development (PERN: React.js, Node.js, Express.js, "
            "PostgreSQL, Tailwind CSS, Vite, PWA), AI Integration (Llama AI, chatbots, sentiment analysis, "
            "recovery context modeling), Low-Level & Engineering (C, WebAssembly/Wasm, Emscripten, REST APIs, Git/GitHub), "
            "Mapping & Payments (Razorpay, Leaflet.js, OpenStreetMap), and Design (Website Design, UI/UX, GSAP)."
        ),
    },
    {
        "id": "project-magnificat",
        "section_id": "projects",
        "section_label": "04 / PROJECTS",
        "title": "Magnificat — Christ Music Society",
        "keywords": [
            "magnificat", "christmas", "christ", "music", "society", "december",
            "remember", "3d", "tree", "wish", "wishes", "gallery", "event", "website",
            "christmusicsociety",
        ],
        "content": (
            "Magnificat (https://christmusicsociety.com/) is a Christmas event website built for Christ Music Society "
            "themed as 'December to Remember'. It features an interactive 3D Christmas tree, event information, "
            "a photo gallery, and sign-in for approved participants to submit one Christmas wish, with admin "
            "controls to manage wishes, gallery photos, and event settings."
        ),
    },
    {
        "id": "project-dairy",
        "section_id": "projects",
        "section_label": "04 / PROJECTS",
        "title": "God's Own Dairy — BCA Final-Year Project",
        "keywords": [
            "dairy", "gods", "own", "milk", "farmer", "cattle", "ecommerce", "pern",
            "bca", "subscription", "delivery", "quality",
        ],
        "content": (
            "God's Own Dairy is Basil's individual BCA final-year PERN stack project. It is a dairy management "
            "and e-commerce platform connecting local cattle farmers with customers, supporting customer/admin/staff "
            "roles, product management, order workflows, delivery scheduling, subscriptions, payments, and milk quality "
            "verification. (AI-based milk quality analysis is planned future scope, not currently implemented.)"
        ),
    },
    {
        "id": "project-care-connect",
        "section_id": "projects",
        "section_label": "04 / PROJECTS",
        "title": "Care-Connect — Palliative Care Platform",
        "keywords": [
            "care", "connect", "palliative", "healthcare", "pookkottumpadam",
            "synbyte", "client", "design", "requirements",
        ],
        "content": (
            "Care-Connect (https://www.palliativepookkottumpadam.com/) is a palliative care platform built as a "
            "client project under Synbyte Technologies. Basil worked on requirement gathering, understanding client "
            "expectations, and website design."
        ),
    },
    {
        "id": "project-relive",
        "section_id": "projects",
        "section_label": "04 / PROJECTS",
        "title": "ReLive — Addiction Recovery Platform",
        "keywords": [
            "relive", "addiction", "recovery", "llama", "ai", "chatbot",
            "sentiment", "emotional", "mental", "health", "synbyte", "github",
        ],
        "content": (
            "ReLive (https://github.com/MuhammedJisil/relive) is an addiction recovery platform built under "
            "Synbyte Technologies. Basil integrated Llama AI features, including an interactive recovery chatbot "
            "and emotional/sentiment analysis with recovery-history context."
        ),
    },
    {
        "id": "project-gym-wifi",
        "section_id": "projects",
        "section_label": "04 / PROJECTS",
        "title": "Gym Management System & Wi-Fi Shop Tracker",
        "keywords": [
            "gym", "fitness", "membership", "wifi", "wi-fi", "shop", "tracker",
            "pwa", "income", "expense", "financial", "dashboard", "synbyte",
        ],
        "content": (
            "Under Synbyte Technologies, Basil also contributed to: (1) Gym Management System — application "
            "architecture, website design, and development covering member management, payment tracking, plans, "
            "analytics, and notifications; and (2) Wi-Fi Shop Tracker — a React, Express, and PostgreSQL PWA "
            "for income/expense tracking, financial dashboards, and monthly summaries."
        ),
    },
    {
        "id": "project-pixel",
        "section_id": "projects",
        "section_label": "04 / PROJECTS",
        "title": "Pixel Image Generator (C + WebAssembly)",
        "keywords": [
            "pixel", "image", "generator", "c", "wasm", "webassembly", "emscripten",
            "experimental", "art", "browser",
        ],
        "content": (
            "Pixel Image Generator is an experimental personal project built with C and WebAssembly using Emscripten, "
            "converting standard images into pixel-art representations directly in the browser."
        ),
    },
    {
        "id": "experience",
        "section_id": "experience",
        "section_label": "05 / EXPERIENCE",
        "title": "Experience — Synbyte Technologies Freelancing Team",
        "keywords": [
            "experience", "work", "job", "freelance", "freelancing", "synbyte",
            "team", "client", "projects",
        ],
        "content": (
            "Basil collaborates with the Synbyte Technologies freelancing team, contributing to client projects "
            "including Care-Connect, ReLive, Gym Management System, and Wi-Fi Shop Tracker."
        ),
    },
    {
        "id": "currently-building",
        "section_id": "currently-building",
        "section_label": "06 / BUILDING",
        "title": "Currently Building — PlaySphere",
        "keywords": [
            "building", "current", "currently", "ongoing", "playsphere", "sports",
            "turf", "venue", "razorpay", "leaflet", "openstreetmap", "pern", "roadmap",
        ],
        "content": (
            "Basil is currently building PlaySphere (ongoing, not yet completed) — a local sports ecosystem "
            "platform built on the PERN stack using Razorpay, OpenStreetMap, and Leaflet for venue discovery, "
            "booking, and tournament coordination."
        ),
    },
    {
        "id": "research",
        "section_id": "research",
        "section_label": "07 / RESEARCH",
        "title": "Research & Innovation Focus",
        "keywords": [
            "research", "innovation", "ai", "context", "sentiment", "wasm",
            "scalability", "postgresql", "llama",
        ],
        "content": (
            "Basil's research interests include: Llama AI context integration and sentiment analysis in recovery "
            "platforms (ReLive), high-performance WebAssembly with C/Emscripten (Pixel Image Generator), and PERN "
            "stack scalability for localized platforms."
        ),
    },
    {
        "id": "contact",
        "section_id": "contact",
        "section_label": "08 / CONTACT",
        "title": "Contact & Social Links",
        "keywords": [
            "contact", "reach", "social", "github", "linkedin", "instagram",
            "twitter", "x", "link", "links", "connect", "hire", "email",
        ],
        "content": (
            "You can connect with Basil Thomas on GitHub (https://github.com/basilthomasx), "
            "LinkedIn (https://www.linkedin.com/in/basilthomasx/), X (https://x.com/basilthomasx), "
            "and Instagram (https://www.instagram.com/basilthomasx/)."
        ),
    },
]

SUGGESTED_QUESTIONS = [
    "What projects has Basil built?",
    "Tell me about Magnificat",
    "What is Basil's tech stack?",
    "What is Basil currently building?",
    "How can I contact Basil?",
]

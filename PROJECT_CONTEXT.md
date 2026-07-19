# Project Context — CloudArchitect AI

This document is the persistent memory for the CloudArchitect AI project. Update it as implementation progresses.

## Project Goal

Build a Generative AI-powered web application that lets users describe a software application in natural language. The system will:

1. Analyze requirements using Generative AI
2. Recommend an AWS cloud architecture
3. Visualize the architecture as an interactive diagram
4. Provide an estimated monthly infrastructure cost

This is an **educational internship project** for IBM GenAI and Cloud Computing. Cost outputs must always be labeled as estimated or mock pricing — never as official AWS billing.

## Current Implementation Status

**Phase:** Foundation (complete)

| Area | Status |
|------|--------|
| Frontend scaffold (React + Vite + TS) | Done |
| Backend scaffold (Express + TS) | Done |
| Health check endpoint (`GET /api/health`) | Done |
| Root documentation | Done |
| Environment variable templates | Done |
| Gemini AI integration | Not started |
| Authentication | Not started |
| Database | Not started |
| React Flow diagram | Not started |
| Tailwind CSS | Not started |
| Cost estimation engine | Not started |

## Architecture Decisions

1. **Monorepo-style layout, separate runtimes** — `frontend/` and `backend/` are independent Node projects with their own `package.json`, dependencies, and scripts. They can be developed, built, and deployed separately.

2. **API keys server-side only** — All secrets (e.g. `GEMINI_API_KEY`) live in `backend/.env`. The frontend uses only public configuration such as `VITE_API_URL`. Never prefix secrets with `VITE_`.

3. **REST API boundary** — The frontend communicates with the backend over HTTP. Initial endpoint: `GET /api/health`.

4. **TypeScript everywhere** — Both frontend and backend use TypeScript for type safety and consistency.

5. **Minimal dependencies** — Only essential libraries are added at each phase. No premature integration of Gemini, auth, or database.

6. **CORS** — Backend allows requests from the configured `FRONTEND_URL` (default `http://localhost:5173`).

7. **Dev proxy** — Vite proxies `/api` to the backend during local development to avoid CORS friction.

## Technology Stack

- **Frontend:** React 19, Vite 8, TypeScript
- **Styling (planned):** Tailwind CSS
- **Visualization (planned):** React Flow
- **Backend:** Node.js, Express 4, TypeScript
- **AI (planned):** Google Gemini API
- **Version control:** Git, GitHub
- **Deployment (planned):** AWS preferred; Vercel/Railway as fallback

## Important Constraints

- Educational project — not production billing or official AWS pricing
- Clearly label all cost figures as **estimated** or **mock**
- Do not expose API keys in frontend code or version control
- Do not commit `.env` files (use `.env.example` templates)
- Keep implementation simple, modular, and beginner-friendly
- Avoid unnecessary libraries and scope creep

## Planned Features (Roadmap)

1. **Requirements input UI** — Form or textarea for natural language app description
2. **Gemini integration** — Backend service to analyze requirements and generate architecture JSON
3. **Architecture visualization** — React Flow diagram from AI-generated components and connections
4. **Mock cost estimation** — Rule-based or lookup-based monthly cost estimates with clear disclaimers
5. **Polish & deploy** — Tailwind styling, error handling, AWS deployment

### Explicitly Out of Scope (for now)

- User authentication
- Persistent database storage
- Real AWS Cost Explorer / Pricing API integration

## Deployment Plan

### Preferred: AWS

- **Frontend:** S3 + CloudFront static hosting, or AWS Amplify
- **Backend:** AWS Lambda + API Gateway, or ECS/Fargate, or Elastic Beanstalk
- **Secrets:** AWS Secrets Manager or SSM Parameter Store for `GEMINI_API_KEY`

### Fallback

- **Frontend:** Vercel
- **Backend:** Railway or Render

### CI/CD (future)

- GitHub Actions for lint, build, and deploy on push to main

## Key Files

| Path | Purpose |
|------|---------|
| `frontend/src/App.tsx` | Main UI entry (placeholder) |
| `frontend/vite.config.ts` | Dev server and API proxy |
| `backend/src/index.ts` | Express app entry |
| `backend/src/routes/health.ts` | Health check route |
| `.gitignore` | Excludes `node_modules`, `.env`, `dist`, `build` |

## Last Updated

Foundation scaffold — July 2026

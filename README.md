# CloudArchitect AI

CloudArchitect AI is a Generative AI-powered web application built for the IBM GenAI and Cloud Computing internship. Users describe a software application in natural language; the app analyzes requirements, recommends an AWS cloud architecture, visualizes it as an interactive diagram, and provides an estimated monthly infrastructure cost.

> **Important:** Cost figures shown by this application are **estimated / mock pricing** for educational purposes. They are **not** official AWS billing estimates.

## Planned Features

- Natural language application requirement input
- Generative AI analysis of requirements (Gemini API)
- AWS cloud architecture recommendations
- Interactive architecture diagram (React Flow)
- Estimated monthly infrastructure cost (mock pricing)

## Technology Stack

| Layer | Technology |
|-------|------------|
| Frontend | React, Vite, TypeScript |
| Styling | Tailwind CSS (planned) |
| Diagrams | React Flow (planned) |
| Backend | Node.js, Express, TypeScript |
| AI | Google Gemini API (planned) |
| Version control | Git, GitHub |
| Deployment | AWS (preferred), Vercel/Railway (fallback) |

## Project Structure

```
cloudarchitect-ai/
├── frontend/     # React + Vite + TypeScript UI
├── backend/      # Express + TypeScript API
├── README.md
└── PROJECT_CONTEXT.md
```

Frontend and backend are separate applications that run independently. API keys and secrets belong **only** in the backend environment — never in frontend code.

## Local Development

### Prerequisites

- [Node.js](https://nodejs.org/) (LTS recommended)
- npm

### Backend

```bash
cd backend
npm install
copy .env.example .env
npm run dev
```

The API runs at `http://localhost:3001`.

Health check: `GET http://localhost:3001/api/health`

### Frontend

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

The UI runs at `http://localhost:5174`. During development, `/api` requests are proxied to the backend.

### Build for Production

```bash
# Backend
cd backend
npm run build
npm start

# Frontend
cd frontend
npm run build
npm run preview
```

## Environment Variables

See `.env.example` in each directory:

- **Backend:** `PORT`, `NODE_ENV`, `FRONTEND_URL`, and (later) `GEMINI_API_KEY`
- **Frontend:** `VITE_API_URL` (public API URL only — no secrets)

## License

Educational internship project.

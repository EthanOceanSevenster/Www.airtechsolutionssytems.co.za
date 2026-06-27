# Simba

A full-stack app with a **Spring Boot (Java 17)** backend and a **Next.js (TypeScript)** frontend.

```
Simba/
├── backend/    Spring Boot REST API  (port 8081)
└── frontend/   Next.js app           (port 3000)
```

## Prerequisites

- Java 17+ (`java -version`)
- Node.js 18+ (`node -v`)
- No Maven install needed — the backend ships the Maven wrapper (`mvnw`).

## Run the backend

```bash
cd backend
./mvnw spring-boot:run        # Windows: .\mvnw.cmd spring-boot:run
```

API endpoints:

- `GET /api/greeting?name=Simba` → `{ "id": 1, "content": "Hello, Simba!" }`
- `GET /api/health` → `{ "status": "UP" }`

## Run the frontend

```bash
cd frontend
npm run dev
```

Open http://localhost:3000. The backend base URL is configured in
`frontend/.env.local` via `NEXT_PUBLIC_API_BASE_URL`.

## How they connect

The frontend calls the backend through `frontend/lib/api.ts`. CORS is enabled
for `http://localhost:3000` in `backend/.../WebConfig.java`. Run both servers
at the same time (two terminals).

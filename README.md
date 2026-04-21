# Announcement Board

A lightweight internal tool for managing announcements.

## Tech Stack

- **Backend**: NestJS (Node.js)
- **Frontend**: Next.js (client-side only — no API routes used) with React 19 and TypeScript
- **Database**: PostgreSQL 16 (via Docker)
- **Styling**: Tailwind CSS 4 with shadcn/ui
- **State Management**: TanStack Query (React Query)
- **Validation**: class-validator (backend), Zod (frontend)
- **Testing**: Jest (backend)

## How to Run

### Prerequisites
- Docker and Docker Compose

### Quick Start

```bash
git clone https://github.com/Bigpumpum001/Announcement_Board
cd Announcement_Board
copy .env.example .env
docker compose up -d --build
```

| Service     | URL                        |
|-------------|----------------------------|
| Frontend    | http://localhost:3000      |
| Backend API | http://localhost:3001      |
| Swagger UI  | http://localhost:3001/api  |

```bash
# Stop
docker compose down
```

## API Endpoints

Base URL: `http://localhost:3001`

Full interactive docs (request/response schemas, try-it-out) available at 
**http://localhost:3001/api** via Swagger UI.

| Method | Endpoint                  | Description                        |
|--------|---------------------------|------------------------------------|
| GET    | /announcements            | List all (pinned first, then desc) |
| GET    | /announcements/:id        | Get single announcement            |
| POST   | /announcements            | Create announcement                |
| PATCH  | /announcements/:id        | Partial update                     |
| DELETE | /announcements/:id        | Delete announcement                |

### Notable behaviours

**GET /announcements** — Return all announcements, pinned items always appear first, then sorted by 
`createdAt` descending.

**Response — 200 OK**
```json
[
  {
    "id": "uuid-1",
    "title": "System Maintenance",
    "body": "Server will be down on Friday 10PM",
    "author": "John Doe",
    "pinned": false,
    "createdAt": "2024-01-01T00:00:00.000Z"
  }
]
```

**POST /announcements** 
Required fields: 
-`title` (max 255)
-`body`
-`author` (max 100) 
-`pinned` is optional (default `false`).

**Request body**
```json
{
  "title": "System Maintenance",
  "body": "Server will be down on Friday 10PM",
  "author": "John Doe",
  "pinned": false
}
```

**Response — 201 Created**
```json
{
  "id": "uuid-1",
  "title": "System Maintenance",
  "body": "Server will be down on Friday 10PM",
  "author": "John Doe",
  "pinned": false,
  "createdAt": "2024-01-01T00:00:00.000Z"
}

```
**Response — 400 Bad Request (Validation Failed)**
```json
{
  "statusCode": 400,
  "message": ["title should not be empty", "author should not be empty"],
  "error": "Bad Request"
}
```

**PATCH /announcements/:id** — all fields optional, send only what changes:

**Request Body (example)**
```json
{ "title": "New title" }
```

**Response — 200 OK**
```json
{
  "id": "uuid-1",
  "title": "New title",
  "body": "Server will be down on Friday 10PM",
  "author": "John Doe",
  "pinned": true,
  "createdAt": "2024-01-01T00:00:00.000Z"
}
```

**Response — 404 Not Found**
```json
{
  "statusCode": 404,
  "message": "Announcement not found",
  "error": "Not Found"
}
```

**DELETE /announcements/:id** — returns  
**Response — 200 OK**
```json
{ "message": "Announcement ID: uuid-1 was deleted successfully" }
```
— if ID not found example:

**Response — 404 Not Found**
```json
{
  "statusCode": 404,
  "message": "Announcement not found",
  "error": "Not Found"
}
```

---

## Testing

```bash
cd backend
npm install --save-dev @types/jest
npm test       
```

Tests cover: CRUD operations, 404 error handling, input validation, and 
pinned-first sort order.

---

## Tradeoffs & Assumptions

### 1. No Authentication
Assumed this is a trusted internal tool on a private network. Any user can 
currently create, update, or delete any announcement. In production, JWT-based 
auth would be the first addition to control who can modify content.

### 2. Dual Validation (Frontend + Backend)
Validation is implemented on both layers — Zod on the frontend and 
class-validator on the backend. This means some rules are defined twice, but 
it provides immediate user feedback on the frontend while ensuring the backend 
rejects invalid data regardless of the client.

---

## What I'd Add with More Time

**Pagination** — currently all announcements are fetched in a single request. 
As the list grows this becomes expensive. I'd add `?page=1&limit=20` query 
params on `GET /announcements`, handle offset-based pagination on the backend, 
and add a paginator to the frontend.

---

## Project Structure
```
Announcement_Board/
├── backend/
│   ├── src/
│   │   ├── announcements/
│   │   │   ├── announcements.controller.ts
│   │   │   ├── announcements.controller.spec.ts
│   │   │   ├── announcements.module.ts
│   │   │   ├── announcements.service.ts
│   │   │   ├── announcements.service.spec.ts
│   │   │   ├── dto/                        # create + update DTOs
│   │   │   └── entities/                   # TypeORM entity
│   │   ├── app.module.ts
│   │   └── main.ts
│   ├── Dockerfile
│   └── package.json
├── frontend/
│   ├── app/
│   │   └── page.tsx
│   ├── components/                         # UI components
│   ├── hooks/                              # TanStack Query hooks
│   ├── libs/api.ts                         # Axios API client
│   ├── types/                              # Shared TypeScript types
│   ├── Dockerfile
│   └── package.json
├── compose.yaml
├── init.sql
├── .env.example
└── README.md
```

## Environment Variables 

Copy `.env.example` to `.env` before running. Default values:

```bash
# Database
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
POSTGRES_DB=Announcement

# Backend
DB_HOST=postgres
DB_PORT=5432
BACKEND_PORT=3001

# Frontend
FRONTEND_PORT=3000
NEXT_PUBLIC_API_URL=http://localhost:3001
```
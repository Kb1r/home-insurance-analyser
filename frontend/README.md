# 🏠 Home Contents Insurance Gap Analyser

A full-stack web application that helps UK homeowners catalogue their home contents room by room, automatically estimates replacement values, and shows exactly how underinsured or overinsured they are.

**Built as a portfolio project to learn FastAPI and Angular 19.**

![Dashboard Screenshot](docs/screenshots/dashboard.png)

---

## 🚀 Quick Start (Single Command)
```bash
git clone https://github.com/Kb1r/home-insurance-analyser.git
cd home-insurance-analyser
docker compose up --build
```

Then open:
- **http://localhost:4200** — Angular frontend
- **http://localhost:8080/docs** — FastAPI Swagger UI

---

## 🎯 The Problem It Solves

Most people have no idea what their home contents are worth. They either:
- **Underinsure** — and face devastating payouts after a burglary or fire
- **Overinsure** — and waste money on premiums they don't need

This app fixes that by letting you catalogue everything you own, room by room, with auto-suggested replacement values from live price lookups.

---

## ✨ Features

- **Room management** — Add rooms by preset or custom name
- **Item cataloguing** — Add items with quantity and estimated value per room
- **Live price lookup** — Type an item name and get an auto-suggested replacement value
- **Coverage dashboard** — See your total contents value vs your policy limit
- **Gap analysis** — Instantly know if you're underinsured, overinsured, or adequately covered
- **Visual charts** — Bar chart by room, doughnut chart showing coverage gap
- **Full CRUD** — Edit and delete rooms and items
- **Data persistence** — Everything stored in PostgreSQL

---

## 🏗️ Architecture
```
┌─────────────────┐     HTTP      ┌─────────────────┐     SQL      ┌──────────────┐
│                 │◄─────────────►│                 │◄────────────►│              │
│  Angular 19     │               │  FastAPI        │              │  PostgreSQL  │
│  (Port 4200)    │               │  (Port 8080)    │              │  (Port 5433) │
│                 │               │                 │              │              │
└─────────────────┘               └─────────────────┘              └──────────────┘
        │                                  │
   Tailwind CSS                    SQLAlchemy ORM
   Chart.js                        Pydantic v2
   TypeScript                      Alembic
```

All three services run in Docker containers orchestrated by docker-compose.

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | Angular 19 | SPA framework |
| Styling | Tailwind CSS 3 | Utility-first CSS |
| Charts | Chart.js | Bar + doughnut visualisations |
| Backend | FastAPI (Python) | REST API |
| ORM | SQLAlchemy (async) | Database access layer |
| Database | PostgreSQL 16 | Persistent storage |
| Migrations | Alembic | Schema versioning |
| Containerisation | Docker + docker-compose | Single-command startup |
| Version Control | Git + GitHub | Source control |

---

## 📁 Project Structure
```
home-insurance-analyser/
├── backend/
│   ├── app/
│   │   ├── api/            # Route handlers (rooms, items, dashboard, price)
│   │   ├── models/         # SQLAlchemy ORM models
│   │   ├── schemas/        # Pydantic request/response schemas
│   │   ├── services/       # Price lookup service
│   │   ├── config.py       # Environment config (pydantic-settings)
│   │   ├── database.py     # Async DB engine + session
│   │   └── main.py         # FastAPI app entry point + CORS
│   ├── Dockerfile
│   └── requirements.txt
├── frontend/
│   └── src/app/
│       ├── components/
│       │   ├── dashboard/      # Coverage dashboard + charts
│       │   ├── room-list/      # Room management page
│       │   └── room-card/      # Individual room with items
│       ├── services/
│       │   └── api.service.ts  # HTTP client service
│       ├── app.component.ts    # Nav shell
│       ├── app.routes.ts       # Client-side routing
│       └── app.config.ts       # HttpClient provider
├── docker-compose.yml
└── README.md
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/rooms/` | List all rooms with items |
| POST | `/api/rooms/` | Create a room |
| DELETE | `/api/rooms/{id}` | Delete a room and its items |
| POST | `/api/items/room/{room_id}` | Add item to a room |
| PUT | `/api/items/{id}` | Update an item |
| DELETE | `/api/items/{id}` | Delete an item |
| GET | `/api/dashboard` | Get full coverage analysis |
| POST | `/api/policy` | Set insurance coverage limit |
| GET | `/api/price/suggest?item_name=` | Get suggested replacement value |

Full interactive docs at **http://localhost:8080/docs**

---

## 📸 Screenshots

### Coverage Dashboard
![Dashboard](docs/screenshots/dashboard.png)

### My Rooms
![Rooms](docs/screenshots/rooms.png)

---

## 🧠 What I Learned

**FastAPI** — Coming from Django, FastAPI felt refreshingly explicit. Dependency injection for DB sessions, Pydantic v2 schemas for automatic validation, and async SQLAlchemy were all new patterns. The auto-generated Swagger UI at `/docs` is genuinely useful for testing during development.

**Angular 19** — First time using Angular after experience with React. The standalone component model (no NgModule boilerplate), TypeScript-first approach, and RxJS for reactive streams were the biggest learning curves. `*ngFor`, `*ngIf`, two-way binding with `[(ngModel)]`, and `@Input`/`@Output` for component communication all clicked once I understood the mental model.

**Async SQLAlchemy** — Using `AsyncSession` with `asyncpg` instead of synchronous SQLAlchemy requires a different mental model — everything is awaited and sessions are managed as context managers via FastAPI's dependency injection.

**Docker networking** — Services communicate by container name (e.g. `db:5432`) rather than `localhost`. The healthcheck on the PostgreSQL container to delay the backend startup was a key fix.

**pyenv** — Managing multiple Python versions per-project using `.python-version` files is far cleaner than virtual environment hacks.

---

## ⚙️ Local Development (Without Docker)

**Backend:**
```bash
cd backend
source venv/bin/activate
uvicorn app.main:app --reload --port 8080
```

**Frontend:**
```bash
cd frontend
ng serve
```

You'll need a local PostgreSQL instance and a `.env` file in `backend/`.

---

## 📄 Licence

MIT
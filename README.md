# Flask + React + SQLAlchemy + Postgres Template

This repo is intended as a clean starting point for new apps:
- Backend: Flask + SQLAlchemy (Alembic configured but no initial migrations)
- Frontend: React (Vite)
- Database: Postgres
- Docker Compose: `db`, `backend`, `frontend`

## Prereqs
- Docker + Docker Compose

## Quick start
1. Copy env file:
   - `cp .env.example .env`
2. Start:
   - `docker compose up --build`
3. Health check (backend):
   - http://localhost:5000/health

## Notes
- Alembic is configured, but there are no revisions in `backend/alembic/versions/`.
- Your app schema will be created after you add models and generate your first migrations.


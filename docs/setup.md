# Setup Guide

## Prerequisites

- Python 3.11
- Node.js 20 or later
- Docker Desktop or compatible Docker runtime
- PostgreSQL, RabbitMQ, and Redis through `docker-compose.yml`

## Start infrastructure

```bash
docker compose up -d postgres rabbitmq redis
```

## Backend

```bash
cd backend
cp .env.example .env
python3.11 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
pip install -r requirements.txt
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Windows PowerShell:

```powershell
cd backend
copy .env.example .env
py -3.11 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

## Celery worker

```bash
cd backend
source .venv/bin/activate
celery -A app.workers.celery_app.celery_app worker --loglevel=INFO
```

## Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

## Local URLs

| Service | URL |
|---|---|
| Frontend | `http://127.0.0.1:5173` |
| Backend API | `http://127.0.0.1:8000` |
| Health check | `http://127.0.0.1:8000/health` |
| RabbitMQ management | `http://127.0.0.1:15672` |

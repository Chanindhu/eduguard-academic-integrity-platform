# EduGuard - Flagship AI Academic Integrity Platform

EduGuard is my flagship full-stack academic integrity platform for universities and schools. It supports role-based workflows for students, lecturers, and administrators, combining assignment submission, plagiarism evidence, AI-generated text risk analysis, feedback, marking, reporting, communication, and administrative analytics in one web application.

## Why This Is the Flagship Project

EduGuard is the clearest demonstration of my AI engineering and product-building work because it brings together full-stack delivery, AI-assisted evidence review, role-based workflows, background processing, reporting, and validation assets in one cohesive platform.

- **AI + integrity workflow:** plagiarism evidence, AI-writing risk indicators, lecturer review controls, recalculation support, and downloadable reports.
- **Production-style architecture:** React/TypeScript frontend, FastAPI backend, PostgreSQL, Celery, RabbitMQ, Redis, object-storage hooks, and Docker-based local infrastructure.
- **Real user surfaces:** separate student, lecturer, and administrator dashboards with protected routes and task-specific workflows.
- **Proof-led delivery:** screenshots, architecture notes, setup docs, test suites, Postman collections, and k6 smoke tests are kept with the code.

## Project Overview

EduGuard is designed as a review-support system rather than an automatic misconduct decision engine. The platform surfaces plagiarism and AI-risk evidence through highlighted spans, similarity details, confidence indicators, downloadable reports, and lecturer-controlled false-detection review workflows.

Core capabilities include:

- Student, lecturer, and administrator authentication flows
- Role-based dashboards and protected routes
- Class, assignment, and submission management
- PDF submission validation and upload finalisation
- Plagiarism evidence extraction and report generation
- AI-generated text risk scoring using linguistic and similarity signals
- Lecturer false-detection review with justification and recalculation
- Marking, feedback, announcements, and communication threads
- Admin analytics, platform management, and user oversight
- Backend pytest suites, frontend unit tests, Playwright E2E tests, Postman collections, and k6 smoke tests


## Interface Preview

| Student Login | Lecturer Login | Administrator Login |
|---|---|---|
| ![Student login](docs/screenshots/student-login.png) | ![Lecturer login](docs/screenshots/lecturer-login.png) | ![Admin login](docs/screenshots/admin-login.png) |

## Proof and Validation Evidence

| Evidence | Where to inspect it | What it proves |
|---|---|---|
| Product screenshots | [`docs/screenshots/`](docs/screenshots/) | Student, lecturer, and admin workflows are implemented as real UI surfaces. |
| Architecture documentation | [`docs/architecture.md`](docs/architecture.md) | The platform has an explicit frontend, backend, database, queue, cache, and storage design. |
| Setup guide | [`docs/setup.md`](docs/setup.md) | The application can be run locally with documented infrastructure and service steps. |
| Test documentation | [`docs/testing.md`](docs/testing.md) | Backend, frontend, browser, API, and performance validation paths are documented. |
| Traceability assets | [`docs/test-strategy-and-traceability/`](docs/test-strategy-and-traceability/) | Requirements are connected to test strategy and validation coverage. |
| API regression coverage | [`postman/`](postman/) and [`docs/api-collections.md`](docs/api-collections.md) | Key API workflows are organized into runnable collections. |
| Performance smoke tests | [`tests/performance/`](tests/performance/) | k6 scripts exist for lightweight load and smoke validation. |
| Security and privacy notes | [`docs/security-and-privacy.md`](docs/security-and-privacy.md) | The project documents role boundaries, evidence handling, and privacy considerations. |

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite, Redux Toolkit, TanStack Query, React Router, React Hook Form, Zod, Tailwind CSS |
| Backend | Python, FastAPI, SQLAlchemy, Pydantic, Uvicorn |
| Database | PostgreSQL |
| AI / Integrity Analysis | Text extraction, lexical similarity, semantic scoring, AI-risk heuristics, optional transformer/perplexity configuration |
| Background Processing | Celery, RabbitMQ, Redis |
| Storage | Local development storage with optional S3-compatible object storage support |
| Testing | Pytest, Vitest, React Testing Library, Playwright, Postman/Newman, k6 |

## Architecture

```text
eduguard-academic-integrity-platform/
|-- backend/                  # FastAPI API, models, services, AI/integrity analysis, tests
|-- frontend/                 # React/TypeScript client for student, lecturer, and admin flows
|-- docs/                     # Architecture, setup, testing, screenshots, security, traceability
|-- postman/                  # API regression collections and local environments
|-- tests/
|   |-- performance/          # k6 smoke/performance scripts
|   `-- test-data/            # Small deterministic files used by validation assets
|-- docker-compose.yml        # Local PostgreSQL, RabbitMQ, and Redis services
|-- .gitignore
`-- README.md
```

## Main Workflows

### Student Workspace

Students can view classes, browse assignment cards, inspect assignment details, submit PDF files, track upload/finalisation status, view published integrity reports, access marked work, and communicate through relevant feedback or class contexts.

### Lecturer Workspace

Lecturers can manage classes and assignments, review submitted files, inspect AI and plagiarism evidence, download highlighted reports, handle false detections with justification, mark submissions, publish feedback, and communicate with students.

### Admin Workspace

Administrators can view platform-level statistics, manage users and roles, oversee classes, review institution-level integrity reports, manage announcements, and access platform settings/help pages.

## Local Setup

### 1. Start local infrastructure

```bash
docker compose up -d postgres rabbitmq redis
```

### 2. Backend setup

```bash
cd backend
cp .env.example .env
python3.11 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
pip install -r requirements.txt
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Backend health check:

```text
http://127.0.0.1:8000/health
```

### 3. Celery worker

Open a second terminal:

```bash
cd backend
source .venv/bin/activate
celery -A app.workers.celery_app.celery_app worker --loglevel=INFO
```

### 4. Frontend setup

Open a third terminal:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Frontend development server:

```text
http://127.0.0.1:5173
```

## Testing and Validation

### Backend tests

```bash
cd backend
source .venv/bin/activate
python -m pytest app/tests -q
```

### Frontend unit tests

```bash
cd frontend
npm test
```

### Browser tests

```bash
cd frontend
npx playwright install chromium
npm run e2e
```

### API regression tests

```bash
newman run postman/user_access_management.postman_collection.json --env-var baseUrl=http://127.0.0.1:8000
newman run postman/document_management.postman_collection.json --env-var baseUrl=http://127.0.0.1:8000
newman run postman/integrity_detection.postman_collection.json --env-var baseUrl=http://127.0.0.1:8000
```

### k6 smoke tests

```bash
k6 run tests/performance/user_access_management_login.k6.js -e BASE_URL=http://127.0.0.1:8000
k6 run tests/performance/document_management_upload.k6.js -e BASE_URL=http://127.0.0.1:8000
k6 run tests/performance/integrity_detection.k6.js -e BASE_URL=http://127.0.0.1:8000
```

## Configuration

Backend configuration is provided through `backend/.env`. Frontend configuration is provided through `frontend/.env`. Example files are included for local development.

Important configuration areas:

- `DATABASE_URL` for PostgreSQL
- `CELERY_BROKER_URL` and `CELERY_RESULT_BACKEND` for background processing
- `GOOGLE_CLIENT_ID` and `VITE_GOOGLE_CLIENT_ID` for OAuth integration
- AI scoring thresholds and optional model settings
- Optional S3-compatible storage settings

## Documentation

- [`docs/architecture.md`](docs/architecture.md) ‚Äö√Ñ√Æ system architecture and component responsibilities
- [`docs/setup.md`](docs/setup.md) ‚Äö√Ñ√Æ local setup and runtime commands
- [`docs/testing.md`](docs/testing.md) ‚Äö√Ñ√Æ backend, frontend, API, and performance validation
- [`docs/api-collections.md`](docs/api-collections.md) ‚Äö√Ñ√Æ Postman/Newman collection overview
- [`docs/security-and-privacy.md`](docs/security-and-privacy.md) ‚Äö√Ñ√Æ security, privacy, and review-support design
- [`docs/test-strategy-and-traceability/`](docs/test-strategy-and-traceability/) ‚Äö√Ñ√Æ traceability for major validation areas

## Project Status

EduGuard is a final-year capstone implementation with a working full-stack codebase, validation assets, and role-based academic integrity workflows. The implementation is suitable for local development, demonstration, regression testing, and further extension into a production-ready deployment.

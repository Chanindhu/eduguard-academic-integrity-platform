# Architecture

EduGuard uses a layered full-stack architecture that separates the user interface, API layer, integrity-analysis services, persistence layer, background processing, and validation assets.

## Component View

```text
React Client
  ├── Student workspace
  ├── Lecturer workspace
  └── Admin workspace
        │
        ▼
FastAPI Backend
  ├── Authentication and role checks
  ├── Class, assignment, and submission APIs
  ├── Integrity report APIs
  ├── False-detection and marking services
  ├── Communication and announcement APIs
  └── Admin analytics APIs
        │
        ├── PostgreSQL
        ├── Local/S3-compatible document storage
        └── Celery workers via RabbitMQ/Redis
```

## Frontend

The frontend is a React and TypeScript application built with Vite. It provides route-protected workspaces for students, lecturers, and administrators. State and data retrieval are handled through Redux Toolkit and TanStack Query, while Zod and React Hook Form support typed validation.

## Backend

The backend is implemented with FastAPI and SQLAlchemy. It exposes API routes for authentication, user management, student workflows, lecturer workflows, integrity reports, false-detection review, marking, communications, and administration.

## Integrity Analysis

Integrity analysis combines document text extraction, normalization, plagiarism evidence generation, AI-risk scoring, report payload generation, and highlighted report output. The system separates evidence generation from academic decision-making so that lecturers can review results with context.

## Background Processing

Celery workers support long-running or asynchronous tasks such as integrity analysis and report-related processing. RabbitMQ is used as the broker and Redis is used as the result backend in the local development configuration.

## Persistence and Storage

PostgreSQL stores users, roles, classes, assignments, submissions, integrity results, feedback, comments, announcements, and audit-related records. File storage can run locally during development and can be configured for S3-compatible storage when required.

# Testing and Validation

EduGuard includes validation assets across the backend, frontend, browser, API, and performance layers.

## Backend pytest

```bash
cd backend
source .venv/bin/activate
python -m pytest app/tests -q
```

## Frontend unit tests

```bash
cd frontend
npm test
```

## Playwright E2E tests

```bash
cd frontend
npx playwright install chromium
npm run e2e
```

## Postman/Newman API regression

```bash
newman run postman/user_access_management.postman_collection.json --env-var baseUrl=http://127.0.0.1:8000
newman run postman/document_management.postman_collection.json --env-var baseUrl=http://127.0.0.1:8000
newman run postman/integrity_detection.postman_collection.json --env-var baseUrl=http://127.0.0.1:8000
newman run postman/false_detection_validation.postman_collection.json --env-var baseUrl=http://127.0.0.1:8000
newman run postman/analytics_reporting.postman_collection.json --env-var baseUrl=http://127.0.0.1:8000
newman run postman/feedback_collaboration.postman_collection.json --env-var baseUrl=http://127.0.0.1:8000
newman run postman/integration_communication.postman_collection.json --env-var baseUrl=http://127.0.0.1:8000
```

## k6 smoke tests

```bash
k6 run tests/performance/user_access_management_login.k6.js -e BASE_URL=http://127.0.0.1:8000
k6 run tests/performance/document_management_upload.k6.js -e BASE_URL=http://127.0.0.1:8000
k6 run tests/performance/integrity_detection.k6.js -e BASE_URL=http://127.0.0.1:8000
k6 run tests/performance/false_detection_override.k6.js -e BASE_URL=http://127.0.0.1:8000
k6 run tests/performance/analytics_reporting_api.k6.js -e BASE_URL=http://127.0.0.1:8000
k6 run tests/performance/feedback_collaboration_api.k6.js -e BASE_URL=http://127.0.0.1:8000
k6 run tests/performance/integration_communication_api.k6.js -e BASE_URL=http://127.0.0.1:8000
```

## Traceability

The traceability documents under `docs/test-strategy-and-traceability/` map functional areas to automated tests and regression assets.

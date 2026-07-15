# API Collections

The `postman/` directory contains reusable regression collections for the main system areas.

| Collection | Area |
|---|---|
| `user_access_management.postman_collection.json` | Login, signup, role and password workflows |
| `document_management.postman_collection.json` | Assignment submission and upload validation |
| `integrity_detection.postman_collection.json` | AI/plagiarism report and job endpoints |
| `false_detection_validation.postman_collection.json` | False-detection review and override flows |
| `analytics_reporting.postman_collection.json` | Student, lecturer, and admin reporting endpoints |
| `feedback_collaboration.postman_collection.json` | Comments, announcements, and communication features |
| `integration_communication.postman_collection.json` | Error contracts, notification payloads, and integration flows |

Typical command:

```bash
newman run postman/user_access_management.postman_collection.json --env-var baseUrl=http://127.0.0.1:8000
```

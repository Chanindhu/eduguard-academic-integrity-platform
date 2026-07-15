# Security and Privacy Design

EduGuard is built around role-based access, controlled submission handling, and human review of AI/plagiarism evidence.

## Access Control

- Student, lecturer, and administrator routes are separated in the frontend and backend.
- Protected API paths validate user role and ownership before exposing submission, report, or class data.
- Logout and invalid session handling clear active access state.

## Submission Handling

- File validation checks extension, MIME type, and content signature where supported.
- Upload finalisation is designed to support safe retries without creating duplicate completed records.
- Runtime uploads and generated reports are stored outside version control.

## Integrity Review

- AI and plagiarism scores are displayed as review-support evidence.
- Highlighted evidence and source metadata support transparent lecturer review.
- False-detection changes require justification and keep the original system result available for audit history.

## Operational Security

- Runtime credentials are loaded through environment variables.
- Database and storage credentials are not embedded in source code.
- Optional S3-compatible storage settings are provided through configuration.
- Test fixtures use small deterministic files for validation rather than production submissions.

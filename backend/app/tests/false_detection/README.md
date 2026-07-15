# False Detection backend tests

This test pack covers the Commit 1 backend foundation for the False Detection and Validation component.

Included coverage:
- override payload validation and removed-range checks
- recalculation helper coverage
- lecturer-only access and scoped submission access
- persistence of the latest override snapshot
- immutable override version creation
- audit event creation
- idempotency-key replay behaviour
- soft edit-lock helper behaviour

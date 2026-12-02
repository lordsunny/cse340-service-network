# W06 Additional Feature

Run `npm install`, then `npm run db:migrate:w05` if W05 has not been migrated, and `npm run db:migrate:w06` against the intended course database. Do not rerun setup on an existing database. Keep DB_URL and SESSION_SECRET private. Run `npm test` and `npm run dev`.

Manual integration checks (not yet performed):
- Guest sees no volunteer controls and cannot POST signup/removal.
- Signed-in user can volunteer for two projects; another user can volunteer for the same project.
- Repeated signup does not create duplicate records.
- Project details show current signup status and removal option.
- Dashboard lists only the signed-in user's projects; removal returns to dashboard.
- Removing from project details returns to details; other users' signups remain unchanged.
- Admin-only management and users routes remain protected.
- Deploy to Render and repeat the above checks with test accounts.

Volunteer actions use POST forms styled as buttons rather than state-changing GET links. The migration is non-destructive and repeatable. Unit tests mock model calls and do not verify actual PostgreSQL execution.

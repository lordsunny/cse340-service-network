# Week 04 assignment
For an existing database run `npm ci`, then `npm run db:migrate:w04`, then `npm run dev`. For an empty database use `npm run db:setup` instead of migration. Configure DB_URL and DB_SSL in the environment; do not commit credentials.

Manual checks before submission:
- Create and edit an organization and a project; verify saved values, redirect and one-time success message.
- Create and edit a category; try a two-character name (server must reject it), 100 characters (accepted), and a duplicate name (rejected).
- Open a project and choose Edit Categories. Verify checked values match the existing assignments. Change them, save, then reopen. Test one selection and no selections.
- Verify all list pages and responsive styling. Deploy to Render and run the migration against the hosted database before testing the hosted site.
- Submit GitHub and Render URLs after verification.

Implementation notes: flash notifications use short-lived in-memory tokens rather than express-session/connect-flash. Validation is explicit controller-side JavaScript rather than express-validator. The category assignment writes are transactional. Newly created projects may have no categories until assigned. The W02 seed-data check enforces initial sample distribution and may fail after legitimate W04 edits or additions; it is not a W04 functional test.

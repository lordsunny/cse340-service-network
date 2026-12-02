# W05 Authentication and Authorization

This update preserves W04 data. Install new dependencies with `npm install` (not `npm ci` on the first installation: the included lockfile predates the added dependencies because the build environment could not reach npm). Commit the regenerated package-lock.json.

1. Keep your existing DB_URL in .env; set SESSION_SECRET to a long random value. For a fresh course database run npm run db:setup; for existing course tables run npm run db:migrate:w05.
2. On the dedicated course database only, run npm run db:seed:admin to create/reset the required hashed-password testing account. Alternatively register the specified account through the website and promote it in pgAdmin as the course instructs. Do not use real personal information or production data with public testing credentials.
3. npm test; npm run dev. Check registration, duplicate email, invalid login, correct login, logout, dashboard protection, /users redirects and admin-only links. Check all W04 create/edit/assignment routes with both GET and POST.
4. Set DB_URL and SESSION_SECRET on Render, run migration and seed against the hosted course database, deploy and repeat tests. Sessions use the express-session default in-memory store; appropriate for a single-instance course demo, not production. Sessions expire on restart. Role changes require a fresh login.
5. Submit your GitHub and Render URLs only after testing.

Local syntax checks and isolated authorization tests passed. Dependency installation, live database and EJS/browser integration, and Render deployment were not verified in this environment.

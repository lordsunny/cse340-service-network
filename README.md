# CSE 340 Service Network — Week 02

Express, EJS and PostgreSQL application. Organizations, projects and categories are retrieved from PostgreSQL using separate model files. Project dates are formatted in SQL, and projects join their sponsoring organizations. Categories list names only, as required for Week 02.

## Setup on Windows

1. Keep your existing `.git` directory and `.env` when copying the updated files into your repository. Never commit `.env`. Replace the old `.env.example` with the sanitized example. Rotate any database password previously exposed in GitHub or chat.
2. Run `npm.cmd ci`. If `.env` is missing, run `Copy-Item .env.example .env`, then edit `.env` locally. Use the Render PostgreSQL External Database URL for `DB_URL`.
3. Run `npm.cmd run db:check`. If tables are missing and the database is new/empty, run `npm.cmd run db:setup`, then `npm.cmd run db:check` again. The setup script deliberately refuses to modify existing course tables. If existing tables are incomplete or incompatible, create a separate fresh PostgreSQL database or back up and review the existing schema before making changes. Do not drop existing data blindly.
4. Run `npm.cmd run dev` and test `/`, `/organizations`, `/projects`, `/categories`, and `/volunteers`.

## Render

Configure `DB_URL` with the Internal Database URL of the same database you initialized locally, `NODE_ENV=production`, and optionally `ENABLE_SQL_LOGGING=true` (query logging is development-only). Build command: `npm ci`. Start command: `npm start`. Deploy the latest commit. Check the Render logs for the exact PostgreSQL error code if a page fails. A successful SELECT NOW alone does not prove the tables exist.

## Assignment

`src/setup.sql` creates the organization, project, category and project_category tables with primary and foreign keys. It inserts the three required organizations, 15 sample service projects and four categories. These are course demonstration records, not verified real-world events. Original replacement graphics use the required logo filenames; they are not official course artwork. Volunteer registration is outside Week 02 scope.

Submit the GitHub repository URL and live Render website URL only after checking the three database pages.

## Security and verification update
The example environment file now contains placeholders only. Rotate the previously exposed database password before deploying. The database check requires four categories, matching the included seed data. JavaScript syntax was checked; live database and HTTP rendering tests still need to be run using your own configured database.

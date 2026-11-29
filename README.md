# CSE 340 Service Network — Week 02

## Local setup (Windows PowerShell)

1. Open this folder in VS Code and run `npm ci`.
2. Run `Copy-Item .env.example .env`. Set `DB_URL` in `.env` to the **External Database URL** from your Render PostgreSQL database. Keep this file private. Leave `NODE_ENV=development` and `ENABLE_SQL_LOGGING=true`.
3. In pgAdmin register your Render server using its host, port 5432, database name, username and password; set SSL Mode to Require. Open Query Tool on your course database and execute `src/setup.sql`.
   **Warning:** This script drops and recreates the four course tables. Use a fresh database or back up existing data first.
4. Run `npm run dev`. Look for `Database connection successful` in the terminal.
5. Visit http://127.0.0.1:3000 and test `/organizations`, `/projects`, `/categories`, and `/volunteers`.

## Render deployment

Push these updated source files to your existing GitHub repository (do not commit `.env` or `node_modules`). In your Render web service, set `DB_URL` to the database's **Internal Database URL**, `NODE_ENV=production`, and `ENABLE_SQL_LOGGING=true` as required by the activity. Logging is active only in development, as in the course example. Build command: `npm ci`; start command: `npm start`. Use the same region for the database and web service. If you used the external URL locally to seed that same database, do not run the reset script again. Deploy and test all three database pages. Submit both the GitHub repository URL and the Render site URL in Canvas.

## Database design

`organization` has the five required columns, including dynamic logo filenames. `project` references exactly one organization. `category` contains a unique ID and name. `project_category` uses a composite primary key and two foreign keys for the many-to-many relationship. Seed data includes three organizations, fifteen projects (five per organization), four categories and at least one category for each project.

## Verification queries

```sql
SELECT organization_id, COUNT(*) FROM project GROUP BY organization_id;
SELECT category_id, name FROM category;
SELECT p.project_id FROM project p LEFT JOIN project_category pc USING (project_id)
WHERE pc.project_id IS NULL;
```
Expect three counts of five, four categories, and zero uncategorized projects.

The application uses TLS by default. `DB_SSL=false` is available only for trusted local databases without TLS. Do not expose database credentials.

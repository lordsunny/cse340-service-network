# CSE 340 Service Network — Week 03

Express, EJS and PostgreSQL application with separate models, controllers, routes and views. This update builds on the Week 02 database and visual design.

## Windows setup

1. Extract the ZIP and copy the project files into your existing GitHub repository folder. Keep your existing `.git` folder and private `.env`. Do not commit `.env`. The supplied `.env.example` contains placeholders only. Rotate any database credentials previously exposed, including in old Git history.
2. Open PowerShell in the repository and run `npm.cmd ci`.
3. If you do not already have a private `.env`, run `Copy-Item .env.example .env` and set `DB_URL` to the correct PostgreSQL URL. For a local PostgreSQL instance without TLS, set `DB_SSL=false`.
4. Run `npm.cmd run db:check`. Only if the database is new and empty, run `npm.cmd run db:setup`, then run the check again. The setup script protects existing tables. The schema is unchanged from Week 02; no migration is required for an already correct database.
5. Run `npm.cmd test` for the HTTP integration test with database fixtures. Then run `npm.cmd run dev` and visit `http://localhost:3000` with the real database configured.

## Routes to verify with a real database

| Path | Expected result |
| --- | --- |
| `/organizations` | All partner organizations, with detail links |
| `/organization/1` | Organization details, logo, contact and links to all its projects |
| `/projects` | At most five projects dated today or later, with project and organization links |
| `/projects/all` | All projects, including past dates, with project and organization links |
| `/project/1` | Title, description, date, location, organization link and linked category tags |
| `/categories` | All category names, linked to details |
| `/category/1` | Category name and links to all associated service projects |
| `/category/999999` | 404 for a nonexistent record |
| `/does-not-exist` | 404 error page |
| `/test-error` | 500 error page (intentional course test route) |

The original seed dates are December 5–19, 2026. Once those dates have passed, an empty upcoming list is correct. If testing later, use legitimate future-dated project records in your development database; the application must not display past projects as upcoming.

The all-projects directory is a supplemental view to satisfy the broad list-page rubric while preserving the required five-project main page.

## MVC organization

- `src/models/organizations.js`: organization listing and detail queries.
- `src/models/projects.js`: project listing, details, upcoming projects and organization/category filtering.
- `src/models/categories.js`: category listing, details and project category lookup.
- `src/controllers/`: model coordination and view rendering, no SQL.
- `src/routes.js`: all route mappings.
- `src/views/`: EJS lists, detail pages, shared partials and 404/500 views.
- `server.js`: Express configuration, middleware, router mounting and server startup.
- `src/setup.sql`: original relational schema and sample data, unchanged.

## Render deployment

1. Commit and push the updated files to your existing GitHub repository. Review `git status` first and confirm no secret files are included.
2. In Render, configure your existing web service with build command `npm ci`, start command `npm start`, `NODE_ENV=production`, and the appropriate `DB_URL` for your database. Keep credentials in environment variables, not in Git. Redeploy the updated commit.
3. Visit the live site and verify every route above. Test the category-to-project and project-to-category links, and confirm the correct 404 and 500 HTTP responses.
4. Submit the GitHub repository URL and the actual live Render site URL in Canvas.

## Verification scope

The included Node test exercises Express routes, controllers, EJS, list limits, links and error handling with mocked database responses. JavaScript syntax was checked. Actual PostgreSQL execution, browser accessibility auditing and Render deployment have not been verified in the preparation environment; complete these checks before submitting. Existing database data and the live server were not modified.

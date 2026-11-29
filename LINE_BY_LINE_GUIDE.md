# Week 02 implementation guide

- `src/setup.sql`: creates the four tables in dependency order, seeds the exact course organizations, preserves fifteen sample projects, and associates them with categories. Primary keys identify rows; foreign keys prevent orphaned references. The junction table allows multiple categories per project.
- `src/models/db.js`: loads environment variables, creates a shared PostgreSQL Pool, optionally logs SQL duration and row counts in development, and exports `testConnection()` to query the database at startup.
- `src/models/organizations.js`: `getAllOrganizations()` selects the five required fields and returns `result.rows`.
- `src/models/projects.js`: `getAllProjects()` joins projects to organizations, formats the date using PostgreSQL `TO_CHAR`, and preserves existing category tags using an aggregate.
- `src/models/categories.js`: `getAllCategories()` retrieves category IDs and names only.
- `server.js`: async route handlers await model functions and pass results to EJS; errors go to central middleware. Startup tests the connection.
- `src/views/organizations.ejs`: loops over organizations and uses the database filename for the logo, including the description and contact email.
- `src/views/projects.ejs`: displays date, title, and sponsoring organization in the required order, plus existing project details.
- `src/views/categories.ejs`: loops through category names without listing associated projects.
- EJS `<%= ... %>` escapes output, while `<%- ... %>` inserts unescaped markup; use the latter for trusted partial includes, not database values.

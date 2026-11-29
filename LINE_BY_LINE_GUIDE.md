# Code guide
- `server.js`: Express routes await the relevant model, then pass records to EJS. Error middleware logs error codes and renders a friendly page.
- `src/models/db.js`: one shared PostgreSQL pool; `testConnection()` checks connectivity. Development logging records query duration and row counts.
- `organizations.js`: selects the five required organization fields.
- `projects.js`: joins projects with organizations and formats the project date.
- `categories.js`: selects category IDs and names.
- `src/setup.sql`: creates the four tables in a transaction, inserts sample records and defines the many-to-many relationship using a composite primary key.
- `scripts/setup-db.js`: initializes only a database without course tables.
- `scripts/check-db.js`: checks record counts and category coverage.
- EJS views loop over model records and escape displayed data using EJS escaped output tags.

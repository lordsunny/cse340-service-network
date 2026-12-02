# Authentication deployment repair

The ZIP includes `.env` (local configuration with a newly generated session secret), `.env.sample` and `.env.example`. No private database URL was present in the source ZIP. Preserve your existing `.env` if it already contains a valid DB_URL; otherwise fill in the blank DB_URL privately. Render uses its own environment variables: DB_URL (or DATABASE_URL), SESSION_SECRET, NODE_ENV=production. Never commit `.env`.

Install with `npm install`, then run `npm run db:migrate:w05`, `npm run db:migrate:w06`, `npm run db:seed:admin` (course test database only), and `npm test`. Run these migrations against the intended hosted database before deploying. Do not run db:setup on an existing database.

The auth form templates render without database access. Account queries now explicitly use the public schema, form handlers tolerate missing bodies, and missing account tables produce a useful flash message rather than a generic error. If the GET /register still fails on Render, capture the Application error log for that request; the original deployed exception was not available for diagnosis.

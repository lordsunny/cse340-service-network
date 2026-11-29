import 'dotenv/config';
import { readFile } from 'node:fs/promises';
import { Pool } from 'pg';
if (!process.env.DB_URL || !/^postgres(?:ql)?:\/\//.test(process.env.DB_URL)) {
  console.error('Set DB_URL to your PostgreSQL connection URL in .env.');
  process.exit(1);
}
const pool = new Pool({ connectionString: process.env.DB_URL, ssl: process.env.DB_SSL === 'false'
    ? false
    : { rejectUnauthorized: false }, connectionTimeoutMillis: 10000 });
try {
  const { rows } = await pool.query("SELECT tablename FROM pg_tables WHERE schemaname = 'public' AND tablename IN ('organization','project','category','project_category')");
  if (rows.length) {
    console.log('Existing course tables:', rows.map(r => r.tablename).join(', '));
    console.log('Setup stopped to protect existing records. Use npm run db:check and review the README.');
    process.exitCode = 1;
  } else {
    const sql = await readFile(new URL('../src/setup.sql', import.meta.url), 'utf8');
    await pool.query(sql);
    console.log('Database initialized successfully. Run npm run db:check.');
  }
} catch (error) {
  console.error('Setup failed:', error.code, error.message);
  process.exitCode = 1;
} finally { await pool.end(); }


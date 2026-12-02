import 'dotenv/config';
import { Pool } from 'pg';

// Reuse PostgreSQL connections across requests. Render requires TLS externally.
const pool = new Pool({
  connectionString: process.env.DB_URL || process.env.DATABASE_URL,
  ssl: process.env.DB_SSL === 'false'
    ? false
    : { rejectUnauthorized: false },
  connectionTimeoutMillis: 10000,
});

pool.on('error', (error) => {
  console.error('Unexpected PostgreSQL pool error:', error.message);
});

let db = pool;
if (process.env.NODE_ENV === 'development' && process.env.ENABLE_SQL_LOGGING === 'true') {
  db = {
    async query(text, params) {
      const start = Date.now();
      try {
        const result = await pool.query(text, params);
        console.log('Executed query:', {
          text: text.replace(/\s+/g, ' ').trim(),
          duration: `${Date.now() - start}ms`,
          rows: result.rowCount,
        });
        return result;
      } catch (error) {
        console.error('Error in query:', { text: text.replace(/\s+/g, ' ').trim(), error: error.message });
        throw error;
      }
    },
    async connect() { return pool.connect(); },
    async close() { await pool.end(); },
  };
}

const testConnection = async () => {
  const result = await db.query('SELECT NOW() AS current_time');
  console.log('Database connection successful:', result.rows[0].current_time);
  return true;
};

export { db as default, testConnection };


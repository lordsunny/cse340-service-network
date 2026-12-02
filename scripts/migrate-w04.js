import db from '../src/models/db.js';
try { await db.query('ALTER TABLE public.category ALTER COLUMN name TYPE VARCHAR(100)'); console.log('W04 migration complete.'); } catch(error) { console.error(error.message); process.exitCode=1; } finally { if(db.close) await db.close(); else await db.end(); }

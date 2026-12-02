import db from '../src/models/db.js';
import bcrypt from 'bcrypt';
try {
  const hash = await bcrypt.hash('cse340!', 12);
  await db.query(`INSERT INTO public.users(name,email,password_hash,role_id) VALUES ($1,$2,$3,(SELECT role_id FROM public.roles WHERE role_name='admin')) ON CONFLICT(email) DO UPDATE SET password_hash=EXCLUDED.password_hash,role_id=EXCLUDED.role_id`, ['admin','admin@example.com',hash]);
  console.log('Course testing admin ready. Use only with synthetic course data.');
} catch(error) { console.error(error.message); process.exitCode=1; } finally { if(db.close) await db.close(); else await db.end(); }

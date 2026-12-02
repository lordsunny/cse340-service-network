import db from '../src/models/db.js';
import {readFile} from 'node:fs/promises';
try { await db.query(await readFile(new URL('../src/migrate-w06.sql',import.meta.url),'utf8')); console.log('W06 migration complete.'); } catch(error) { console.error(error.message); process.exitCode=1; } finally { if(db.close) await db.close(); else await db.end(); }

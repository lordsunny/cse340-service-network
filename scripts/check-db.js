import 'dotenv/config';
import db from '../src/models/db.js';
import { getAllOrganizations } from '../src/models/organizations.js';
import { getAllProjects } from '../src/models/projects.js';
import { getAllCategories } from '../src/models/categories.js';
try {
  const [organizations, projects, categories] = await Promise.all([getAllOrganizations(), getAllProjects(), getAllCategories()]);
  const counts = await db.query(`SELECT o.name, COUNT(p.project_id)::int AS projects FROM public.organization o LEFT JOIN public.project p USING (organization_id) GROUP BY o.organization_id, o.name`);
  const missing = await db.query(`SELECT p.project_id FROM public.project p WHERE NOT EXISTS (SELECT 1 FROM public.project_category pc WHERE pc.project_id = p.project_id)`);
  console.table(counts.rows);
  console.log({ organizations: organizations.length, projects: projects.length, categories: categories.length, uncategorized: missing.rowCount });
  if (organizations.length < 3 || projects.length < 15 || categories.length < 4 || counts.rows.some(r => r.projects < 5) || missing.rowCount) throw new Error('Database does not meet W02 minimum counts.');
  console.log('W02 database checks passed.');
} catch (error) {
  console.error('Database check failed:', error.code, error.message);
  process.exitCode = 1;
} finally { if (db.close) await db.close(); else await db.end(); }

import { test } from 'node:test';
import assert from 'node:assert/strict';
import app from '../server.js';
import db from '../src/models/db.js';

// Test the actual HTTP router, controllers, and EJS with deterministic database fixtures.
// No external DB is contacted, and this does not replace PostgreSQL deployment testing.
const organizations = [{ organization_id: 1, name: 'BrightFuture Builders', description: 'Community support', contact_email: 'example@example.org', logo_filename: 'brightfuture-logo.png' }];
const categories = [{ category_id: 1, name: 'Environmental' }, { category_id: 2, name: 'Educational' }];
const projects = Array.from({ length: 7 }, (_, i) => ({ project_id: i+1, organization_id: 1, title: `Service project ${i+1}`, description: 'Project description', location: 'Community center', project_date: 'December 5, 2026', organization_name: organizations[0].name }));

test('Week 03 MVC HTTP integration with database fixtures', async () => {
  const original = db.query;
  let fail = false;
  const queries = [];
  db.query = async (sql, params = []) => {
    queries.push({ sql, params });
    if (fail) throw new Error('Simulated database outage');
    let rows;
    if (sql.includes('FROM public.project AS p')) {
      if (sql.includes('pc.category_id = $1')) rows = projects.filter(p => params[0] === 1 && p.project_id <= 2);
      else if (sql.includes('p.project_id = $1')) rows = projects.filter(p => p.project_id === params[0]);
      else if (sql.includes('p.organization_id = $1')) rows = projects.filter(p => p.organization_id === params[0]);
      else if (sql.includes('LIMIT $1')) { assert.match(sql, /CURRENT_DATE/); assert.deepEqual(params, [5]); rows = projects.slice(0, params[0]); }
      else rows = projects;
    } else if (sql.includes('FROM public.category AS c')) rows = params[0] === 1 ? categories : [];
    else if (sql.includes('FROM public.category')) rows = params.length ? categories.filter(c => c.category_id === params[0]) : categories;
    else if (sql.includes('FROM public.organization')) rows = params.length ? organizations.filter(o => o.organization_id === params[0]) : organizations;
    else throw new Error('Unexpected query');
    return { rows, rowCount: rows.length };
  };
  const server = app.listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  const get = async (path, status = 200) => { const response = await fetch(base + path); assert.equal(response.status, status, path); return response.text(); };
  try {
    await get('/'); await get('/volunteers'); await get('/css/main.css');
    assert.match(await get('/organizations'), /href="\/organization\/1"/);
    let html = await get('/organization/1'); assert.match(html, /BrightFuture Builders/); assert.match(html, /href="\/project\/7"/);
    html = await get('/projects'); assert.equal((html.match(/href="\/project\/\d+"/g) || []).length, 5); assert.match(html, /href="\/organization\/1"/);
    assert.match(html, /href="\/projects\/all"/);
    html = await get('/projects/all'); assert.equal((html.match(/href="\/project\/\d+"/g) || []).length, 7); assert.match(html, /href="\/projects"/);
    html = await get('/project/1'); assert.match(html, /Project description/); assert.match(html, /href="\/category\/1"/); assert.match(html, /href="\/category\/2"/); assert.match(html, /href="\/organization\/1"/);
    assert.match(await get('/categories'), /href="\/category\/2"/);
    html = await get('/category/1'); assert.match(html, /Environmental/); assert.match(html, /href="\/project\/2"/); assert.doesNotMatch(html, /href="\/project\/3"/);
    assert.match(await get('/category/2'), /No service projects/);
    for (const path of ['/missing', '/category/999', '/project/999', '/organization/999', '/project/not-a-number', '/category/999999999999']) assert.match(await get(path, 404), /Error 404/);
    assert.match(await get('/test-error', 500), /Error 500/);
    fail = true; assert.match(await get('/categories', 500), /Error 500/); fail = false;
    assert.ok(queries.some(q => q.sql.includes('pc.category_id = $1') && q.params[0] === 1));
    assert.ok(queries.some(q => q.sql.includes('pc.project_id = $1') && q.params[0] === 1));
  } finally {
    db.query = original;
    await new Promise(resolve => server.close(resolve));
  }
});

// Load environment variables from .env when present.
import 'dotenv/config';

// Import Express and path utilities.
import express from 'express';
import { fileURLToPath } from 'url';
import path from 'path';

import { testConnection } from './src/models/db.js';

// Import the required database retrieval functions.
import { getAllOrganizations } from './src/models/organizations.js';
import { getAllProjects } from './src/models/projects.js';
import { getAllCategories } from './src/models/categories.js';

// Use Render's port or the local development port.
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Resolve this file's directory for reliable static and view paths.
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create the Express application.
const app = express();

// Serve CSS and images from public/.
app.use(express.static(path.join(__dirname, 'public')));

// Configure EJS templates.
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src/views'));

// Home page.
app.get('/', (req, res) => {
  res.render('home', { title: 'Home' });
});

// Organizations: retrieve database records and pass them to EJS.
app.get('/organizations', async (req, res, next) => {
  try {
    const organizations = await getAllOrganizations();
    res.render('organizations', {
      title: 'Our Partner Organizations',
      organizations,
    });
  } catch (error) {
    next(error);
  }
});

// Projects: retrieve projects joined to their sponsoring organizations.
app.get('/projects', async (req, res, next) => {
  try {
    const projects = await getAllProjects();
    // Console output helps verify retrieval during local development.
    console.log('Retrieved service projects:', projects.length);
    res.render('projects', {
      title: 'Service Projects',
      projects,
    });
  } catch (error) {
    next(error);
  }
});

// Categories: retrieve categories dynamically from PostgreSQL.
app.get('/categories', async (req, res, next) => {
  try {
    const categories = await getAllCategories();
    res.render('categories', {
      title: 'Service Categories',
      categories,
    });
  } catch (error) {
    next(error);
  }
});

// Volunteers page remains part of the existing W01 site.
app.get('/volunteers', (req, res) => {
  res.render('volunteers', { title: 'Volunteers' });
});

// Friendly 404 response.
app.use((req, res) => {
  res.status(404).render('error', { title: 'Page Not Found', message: 'The requested page could not be found.' });
});

// Central error handler for database and route errors.
app.use((error, req, res, next) => {
  console.error('Application error:', { path: req.path, code: error.code, message: error.message });
  res.status(500).render('error', { title: 'Page unavailable', message: 'We could not load this page. Please try again later.' });
});

// Test the database connection at startup.
app.listen(PORT, async () => {
  try {
    await testConnection();
    console.log(`Server is running at http://127.0.0.1:${PORT}`);
    console.log(`Environment: ${NODE_ENV}`);
  } catch (error) {
    console.error('Error connecting to the database:', error.message);
  }
});

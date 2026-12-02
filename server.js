// Load environment variables from .env when present.
import 'dotenv/config';

// Import Express and path utilities.
import express from 'express';
import session from 'express-session';
import {randomBytes} from 'node:crypto';
import { fileURLToPath } from 'url';
import path from 'path';

import { testConnection } from './src/models/db.js';

import router from './src/routes.js';
import flash from './src/middleware/flash.js';

// Use Render's port or the local development port.
const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';

// Resolve this file's directory for reliable static and view paths.
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create the Express application.
const app = express();

// Serve CSS and images from public/.
app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

// Configure EJS templates.
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src/views'));

app.set('trust proxy', 1);
if (NODE_ENV === 'production' && !process.env.SESSION_SECRET) throw new Error('SESSION_SECRET is required in production');
app.use(session({name:'sn_session',secret:process.env.SESSION_SECRET || randomBytes(32).toString('hex'),resave:false,saveUninitialized:false,cookie:{httpOnly:true,sameSite:'lax',secure:NODE_ENV==='production',maxAge:3600000}}));
app.use(flash);
app.use((req,res,next)=>{
  res.locals.user=req.session.user || null;
  res.locals.isLoggedIn=Boolean(res.locals.user);
  res.locals.NODE_ENV=NODE_ENV;
  next();
});
app.use(router);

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

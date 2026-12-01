import 'dotenv/config';
import express from 'express';
import { fileURLToPath } from 'url';
import path from 'path';
import { testConnection } from './src/models/db.js';
import router from './src/routes.js';
import { handleNotFound, handleError } from './src/controllers/errors.js';

const PORT = process.env.PORT || 3000;
const NODE_ENV = process.env.NODE_ENV || 'development';
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'src/views'));
app.use((req, res, next) => {
  if (NODE_ENV === 'development') console.log(`${req.method} ${req.path}`);
  res.locals.NODE_ENV = NODE_ENV;
  next();
});
app.use(router);
app.use(handleNotFound);
app.use(handleError);

// Export the app for HTTP integration tests without opening a second listener.
export default app;
if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  app.listen(PORT, async () => {
    console.log(`Server is running at http://127.0.0.1:${PORT}`);
    try { await testConnection(); }
    catch (error) { console.error('Error connecting to the database:', error.message); }
  });
}

import express from 'express';
import { showHomePage, showVolunteersPage } from './controllers/index.js';
import { showOrganizationsPage, showOrganizationDetailsPage } from './controllers/organizations.js';
import { showProjectsPage, showAllProjectsPage, showProjectDetailsPage } from './controllers/projects.js';
import { showCategoriesPage, showCategoryDetailsPage } from './controllers/categories.js';
import { testErrorPage } from './controllers/errors.js';

const router = express.Router();
// Express 4 does not automatically forward rejected async handlers.
const asyncHandler = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
router.get('/', showHomePage);
router.get('/volunteers', showVolunteersPage);
router.get('/organizations', asyncHandler(showOrganizationsPage));
router.get('/organization/:id', asyncHandler(showOrganizationDetailsPage));
router.get('/projects', asyncHandler(showProjectsPage));
router.get('/projects/all', asyncHandler(showAllProjectsPage));
router.get('/project/:id', asyncHandler(showProjectDetailsPage));
router.get('/categories', asyncHandler(showCategoriesPage));
router.get('/category/:id', asyncHandler(showCategoryDetailsPage));
router.get('/test-error', testErrorPage);
export default router;

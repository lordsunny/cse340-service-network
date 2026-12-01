import { getAllCategories, getCategoryDetails } from '../models/categories.js';
import { getProjectsByCategoryId } from '../models/projects.js';
import { getValidId, notFound } from './errors.js';

const showCategoriesPage = async (req, res) => {
  const categories = await getAllCategories();
  res.render('categories', { title: 'Service Categories', categories });
};

const showCategoryDetailsPage = async (req, res) => {
  const categoryId = getValidId(req.params.id);
  const category = await getCategoryDetails(categoryId);
  if (!category) throw notFound('Category not found.');
  const projects = await getProjectsByCategoryId(categoryId);
  res.render('category', { title: category.name, category, projects });
};
export { showCategoriesPage, showCategoryDetailsPage };

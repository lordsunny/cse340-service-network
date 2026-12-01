import db from './db.js';

const getAllCategories = async () => {
  const result = await db.query('SELECT category_id, name FROM public.category ORDER BY name;');
  return result.rows;
};

const getCategoryDetails = async (categoryId) => {
  const result = await db.query('SELECT category_id, name FROM public.category WHERE category_id = $1;', [categoryId]);
  return result.rows[0] || null;
};

const getCategoriesByProjectId = async (projectId) => {
  const result = await db.query(`SELECT c.category_id, c.name
    FROM public.category AS c
    JOIN public.project_category AS pc ON pc.category_id = c.category_id
    WHERE pc.project_id = $1 ORDER BY c.name;`, [projectId]);
  return result.rows;
};

export { getAllCategories, getCategoryDetails, getCategoriesByProjectId };

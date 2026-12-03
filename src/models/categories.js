import db from './db.js';

const getAllCategories = async () => {
  const query = `
    SELECT category_id, name
    FROM public.category
    ORDER BY name;
  `;
  const result = await db.query(query);
  return result.rows;
};

export { getAllCategories };

export const getCategoryDetails = async (id) => { return (await db.query('SELECT * FROM public.category WHERE category_id=$1',[id])).rows[0]; }
export const createCategory = async ({name}) => { return (await db.query('INSERT INTO public.category(name) VALUES($1) RETURNING category_id',[name])).rows[0]; }
export const updateCategory = async (id,{name}) => { const result=await db.query('UPDATE public.category SET name=$1 WHERE category_id=$2 RETURNING category_id',[name,id]); if (!result.rowCount) throw new Error('Category not found'); return result.rows[0]; }
export const getCategoriesByServiceProjectId = async (id) => { return (await db.query('SELECT c.category_id,c.name FROM public.category c JOIN public.project_category pc USING(category_id) WHERE pc.project_id=$1 ORDER BY c.name',[id])).rows; }
const assignCategoryToProject = async (projectId,categoryId,client) => { await client.query('INSERT INTO public.project_category(project_id,category_id) VALUES($1,$2)',[projectId,categoryId]); }
export const updateCategoryAssignments = async (projectId,categoryIds) => { const client=await db.connect(); try { await client.query('BEGIN'); const project=await client.query('SELECT project_id FROM public.project WHERE project_id=$1 FOR UPDATE',[projectId]); if (!project.rowCount) throw new Error('Project not found'); await client.query('DELETE FROM public.project_category WHERE project_id=$1',[projectId]); for(const id of categoryIds) await assignCategoryToProject(projectId,id,client); await client.query('COMMIT'); } catch(error) { await client.query('ROLLBACK'); throw error; } finally { client.release(); } }

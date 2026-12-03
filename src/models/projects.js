import db from './db.js';

const getAllProjects = async () => {
  const query = `
    SELECT p.project_id, p.organization_id, p.title, p.description, p.location,
           TO_CHAR(p.project_date, 'FMMonth FMDD, YYYY') AS project_date,
           o.name AS organization_name
    FROM public.project AS p
    INNER JOIN public.organization AS o ON p.organization_id = o.organization_id
    ORDER BY p.project_date, p.title;
  `;
  const result = await db.query(query);
  return result.rows;
};

const getProjectDetails = async (id) => {
  const result = await db.query(`
    SELECT p.project_id, p.organization_id, p.title, p.description, p.location,
           TO_CHAR(p.project_date, 'YYYY-MM-DD') AS project_date,
           o.name AS organization_name
    FROM public.project p JOIN public.organization o USING (organization_id)
    WHERE p.project_id = $1`, [id]);
  return result.rows[0];
};

const updateProject = async (id, { title, description, location, project_date, organization_id }) => {
  const result = await db.query(`
    UPDATE public.project
    SET title = $1, description = $2, location = $3, project_date = $4, organization_id = $5
    WHERE project_id = $6 RETURNING project_id`,
    [title, description, location, project_date, organization_id, id]);
  if (!result.rows.length) throw new Error('Project could not be updated.');
  return result.rows[0];
};

export { getAllProjects, getProjectDetails, updateProject };

export const createProject = async ({title,description,location,project_date,organization_id}) => { return (await db.query('INSERT INTO public.project(title,description,location,project_date,organization_id) VALUES($1,$2,$3,$4,$5) RETURNING project_id',[title,description,location,project_date,organization_id])).rows[0]; }

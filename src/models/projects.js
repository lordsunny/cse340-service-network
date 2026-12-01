import db from './db.js';

// Reuse the projection so all project views receive the same fields.
const projectSelect = `SELECT p.project_id, p.organization_id, p.title, p.description, p.location,
    p.project_date AS date, TO_CHAR(p.project_date, 'FMMonth FMDD, YYYY') AS project_date,
    o.name AS organization_name
  FROM public.project AS p
  JOIN public.organization AS o ON o.organization_id = p.organization_id`;
const sortOrder = ' ORDER BY p.project_date, p.title, p.project_id';

const getAllProjects = async () => {
  const result = await db.query(projectSelect + sortOrder);
  return result.rows;
};

const getUpcomingProjects = async (numberOfProjects) => {
  const result = await db.query(projectSelect + ' WHERE p.project_date >= CURRENT_DATE' + sortOrder + ' LIMIT $1;', [numberOfProjects]);
  return result.rows;
};

const getProjectDetails = async (projectId) => {
  const result = await db.query(projectSelect + ' WHERE p.project_id = $1;', [projectId]);
  return result.rows[0] || null;
};

const getProjectsByOrganizationId = async (organizationId) => {
  const result = await db.query(projectSelect + ' WHERE p.organization_id = $1' + sortOrder, [organizationId]);
  return result.rows;
};

const getProjectsByCategoryId = async (categoryId) => {
  const result = await db.query(projectSelect + ` JOIN public.project_category AS pc ON pc.project_id = p.project_id
    WHERE pc.category_id = $1` + sortOrder, [categoryId]);
  return result.rows;
};

export { getAllProjects, getUpcomingProjects, getProjectDetails, getProjectsByOrganizationId, getProjectsByCategoryId };

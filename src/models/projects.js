// Retrieve service projects and the organization that sponsors each project.
import db from './db.js';

export async function getAllProjects() {
  const query = `
    SELECT
      project.project_id,
      project.organization_id,
      project.title,
      project.description,
      project.location,
      TO_CHAR(project.project_date, 'FMMonth FMDD, YYYY') AS project_date,
      organization.name AS organization_name,
      COALESCE(
        ARRAY_AGG(category.name ORDER BY category.name)
          FILTER (WHERE category.name IS NOT NULL),
        ARRAY[]::VARCHAR[]
      ) AS categories
    FROM public.project
    INNER JOIN public.organization
      ON project.organization_id = organization.organization_id
    LEFT JOIN public.project_category
      ON project.project_id = project_category.project_id
    LEFT JOIN public.category
      ON project_category.category_id = category.category_id
    GROUP BY
      project.project_id,
      project.organization_id,
      project.title,
      project.description,
      project.location,
      project.project_date,
      organization.name
    ORDER BY project.project_date, project.title;
  `;
  const result = await db.query(query);
  return result.rows;
}

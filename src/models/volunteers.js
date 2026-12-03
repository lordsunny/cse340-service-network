import db from './db.js';

export const addVolunteer = async (userId, projectId) => {
    const result = await db.query(`INSERT INTO public.project_volunteer (user_id, project_id)
        VALUES ($1, $2) ON CONFLICT (user_id, project_id) DO NOTHING`, [userId, projectId]);
    return result.rowCount > 0;
}

export const removeVolunteer = async (userId, projectId) => {
    const result = await db.query(`DELETE FROM public.project_volunteer
        WHERE user_id = $1 AND project_id = $2`, [userId, projectId]);
    return result.rowCount > 0;
}

export const isVolunteer = async (userId, projectId) => {
    const result = await db.query(`SELECT EXISTS (SELECT 1 FROM public.project_volunteer
        WHERE user_id = $1 AND project_id = $2) AS volunteering`, [userId, projectId]);
    return result.rows[0].volunteering;
}

export const getVolunteerProjects = async (userId) => {
    const result = await db.query(`SELECT p.project_id, p.title, p.location,
        TO_CHAR(p.project_date, 'YYYY-MM-DD') AS project_date, o.name AS organization_name
        FROM public.project_volunteer v JOIN public.project p USING (project_id)
        JOIN public.organization o USING (organization_id)
        WHERE v.user_id = $1 ORDER BY p.project_date, p.title, p.project_id`, [userId]);
    return result.rows;
}

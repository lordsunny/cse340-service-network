import db from './db.js';

const getAllOrganizations = async () => {
  const query = `
    SELECT organization_id, name, description, contact_email, logo_filename
    FROM public.organization
    ORDER BY name;
  `;
  const result = await db.query(query);
  return result.rows;
};

export { getAllOrganizations };

export const getOrganizationDetails = async (id) => { return (await db.query('SELECT * FROM public.organization WHERE organization_id=$1',[id])).rows[0]; }
export const createOrganization = async ({name,description,contact_email,logo_filename}) => { return (await db.query('INSERT INTO public.organization(name,description,contact_email,logo_filename) VALUES($1,$2,$3,$4) RETURNING organization_id',[name,description,contact_email,logo_filename])).rows[0]; }
export const updateOrganization = async (id,{name,description,contact_email,logo_filename}) => { const result=await db.query('UPDATE public.organization SET name=$1,description=$2,contact_email=$3,logo_filename=$4 WHERE organization_id=$5 RETURNING organization_id',[name,description,contact_email,logo_filename,id]); if (!result.rowCount) throw new Error('Organization not found'); return result.rows[0]; }

import { getAllOrganizations, getOrganizationDetails } from '../models/organizations.js';
import { getProjectsByOrganizationId } from '../models/projects.js';
import { getValidId, notFound } from './errors.js';

const showOrganizationsPage = async (req, res) => {
  const organizations = await getAllOrganizations();
  res.render('organizations', { title: 'Our Partner Organizations', organizations });
};

const showOrganizationDetailsPage = async (req, res) => {
  const organizationId = getValidId(req.params.id);
  const organizationDetails = await getOrganizationDetails(organizationId);
  if (!organizationDetails) throw notFound('Organization not found.');
  const projects = await getProjectsByOrganizationId(organizationId);
  res.render('organization', { title: organizationDetails.name, organizationDetails, projects });
};
export { showOrganizationsPage, showOrganizationDetailsPage };

import { getAllProjects, getUpcomingProjects, getProjectDetails } from '../models/projects.js';
import { getCategoriesByProjectId } from '../models/categories.js';
import { getValidId, notFound } from './errors.js';

const NUMBER_OF_UPCOMING_PROJECTS = 5;
const showProjectsPage = async (req, res) => {
  const projects = await getUpcomingProjects(NUMBER_OF_UPCOMING_PROJECTS);
  res.render('projects', { title: 'Upcoming Service Projects', projects, showAll: false });
};

const showAllProjectsPage = async (req, res) => {
  const projects = await getAllProjects();
  res.render('projects', { title: 'All Service Projects', projects, showAll: true });
};

const showProjectDetailsPage = async (req, res) => {
  const projectId = getValidId(req.params.id);
  const project = await getProjectDetails(projectId);
  if (!project) throw notFound('Service project not found.');
  const categories = await getCategoriesByProjectId(projectId);
  res.render('project', { title: project.title, project, categories });
};
export { showProjectsPage, showAllProjectsPage, showProjectDetailsPage };

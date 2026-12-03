import {formErrors} from '../middleware/validation.js';
import {isVolunteer} from '../models/volunteers.js';
import { getCategoriesByServiceProjectId } from '../models/categories.js';
import { getProjectDetails, updateProject, createProject, getAllProjects } from '../models/projects.js';
import { getAllOrganizations } from '../models/organizations.js';

const validId = value => /^\d+$/.test(String(value)) && Number(value) > 0 && Number(value) <= 2147483647;
const notFound = res => res.status(404).render('error', { title: 'Project not found', message: 'The requested project does not exist.' });

export const showProjectDetails = async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return notFound(res);
    const project = await getProjectDetails(req.params.id);
    if (!project) return notFound(res);
    const volunteering = req.session?.user ? await isVolunteer(req.session.user.user_id, req.params.id) : false;
    res.render('project-details', { title: project.title, project, volunteering, categories: await getCategoriesByServiceProjectId(req.params.id) });
  } catch (error) { next(error); }
};

export const showEditProjectForm = async (req, res, next) => {
  try {
    if (!validId(req.params.id)) return notFound(res);
    const project = await getProjectDetails(req.params.id);
    if (!project) return notFound(res);
    const organizations = await getAllOrganizations();
    res.render('edit-project', { title: 'Edit Service Project', project, organizations, errors: [] });
  } catch (error) { next(error); }
};

const processProjectForm = async (req, res, next, editing) => {
  try {
    if (editing && !validId(req.params.id)) return notFound(res);
    const existing = editing ? await getProjectDetails(req.params.id) : {};
    if (!existing) return notFound(res);
    const organizations = await getAllOrganizations();
    const field = name => typeof req.body[name] === 'string' ? req.body[name].trim() : '';
    const project = { project_id: existing.project_id, title: field('title'), description: field('description'), location: field('location'), project_date: field('project_date'), organization_id: field('organization_id') };
    const errors = formErrors(req);
    if (project.title.length < 3 || project.title.length > 150) errors.push('Title must be 3–150 characters.');
    if (!project.description) errors.push('Description is required.');
    if (!project.location || project.location.length > 180) errors.push('Location must be 1–180 characters.');
    const date = new Date(project.project_date + 'T00:00:00Z');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(project.project_date) || !Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== project.project_date || project.project_date.startsWith('0000')) errors.push('Enter a valid project date.');
    if (!validId(project.organization_id) || !organizations.some(org => Number(org.organization_id) === Number(project.organization_id))) errors.push('Select a valid organization.');
    if (errors.length) return res.status(400).render(editing?'edit-project':'new-project', { title: editing?'Edit Service Project':'Create New Service Project', project, organizations, errors });
    const saved = editing ? await updateProject(req.params.id, project) : await createProject(project);
    req.flash('success', editing?'Project updated successfully.':'Project created successfully. Assign categories from the details page.');
    res.redirect(303, `/project/${saved.project_id}`);
  } catch (error) { next(error); }
};

export const processEditProjectForm=(req,res,next)=>processProjectForm(req,res,next,true);
export const processNewProjectForm=(req,res,next)=>processProjectForm(req,res,next,false);
export const showNewProjectForm = async (req,res,next) => { try { res.render('new-project',{title:'Create New Service Project',project:{title:'',description:'',location:'',project_date:'',organization_id:''},organizations:await getAllOrganizations(),errors:[]}); } catch(error) { next(error); } }
export const showProjects = async (req,res,next) => { try { res.render('projects',{title:'Service Projects',projects:await getAllProjects()}); } catch(error) { next(error); } }

// Dependency injection keeps the request handlers independently testable.
export const createVolunteerHandlers = ({getProjectDetails, addVolunteer, removeVolunteer}) => {
    const validId = value => /^\d+$/.test(String(value)) && Number(value) > 0 && Number(value) <= 2147483647;
    const change = joining => async (req, res, next) => {
        try {
            const id = req.params.id;
            const userId = req.session.user.user_id;
            if (!validId(id) || !await getProjectDetails(id)) {
                return res.status(404).render('error', {title: 'Project not found', message: 'The requested project does not exist.'});
            }
            const changed = await (joining ? addVolunteer : removeVolunteer)(userId, id);
            req.flash('success', joining ? (changed ? 'You are now volunteering for this project.' : 'You are already volunteering for this project.') : (changed ? 'Your volunteer signup has been removed.' : 'You are not signed up for this project.'));
            const destination = !joining && req.body?.returnTo === 'dashboard' ? '/dashboard' : `/project/${id}`;
            return res.redirect(303, destination);
        } catch (error) { next(error); }
    };
    return {processVolunteerSignup: change(true), processVolunteerRemoval: change(false)};
}

const showHomePage = (req, res) => res.render('home', { title: 'Home' });
const showVolunteersPage = (req, res) => res.render('volunteers', { title: 'Volunteers' });
export { showHomePage, showVolunteersPage };

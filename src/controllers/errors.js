const notFound = (message = 'The requested page could not be found.') => {
  const error = new Error(message);
  error.status = 404;
  return error;
};

const getValidId = (value) => {
  if (!/^\d+$/.test(value) || Number(value) < 1 || Number(value) > 2147483647) {
    throw notFound('The requested record could not be found.');
  }
  return Number(value);
};

const testErrorPage = (req, res, next) => next(new Error('This is a test error'));
const handleNotFound = (req, res, next) => next(notFound());
const handleError = (error, req, res, next) => {
  if (res.headersSent) return next(error);
  const status = error.status === 404 ? 404 : 500;
  if (status === 500) console.error('Application error:', error.message);
  res.status(status).render(`errors/${status}`, {
    title: status === 404 ? 'Page Not Found' : 'Server Error',
    message: status === 404 ? error.message : 'We could not load this page. Please try again later.',
  });
};
export { notFound, getValidId, testErrorPage, handleNotFound, handleError };

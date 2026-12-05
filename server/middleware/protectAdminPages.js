// Sends visitors who are not logged in to the admin login page.
// Only HTML pages are protected; admin.css and admin.js stay public
// so that the login page can still load its style and script.
function protectAdminPages(req, res, next) {
  const isPage = req.path === '/' || req.path.endsWith('.html');
  const isLoginPage = req.path === '/login.html';

  if (!isPage || isLoginPage) {
    return next();
  }
  if (req.session && req.session.adminId) {
    return next();
  }
  res.redirect('/admin/login.html');
}

module.exports = protectAdminPages;
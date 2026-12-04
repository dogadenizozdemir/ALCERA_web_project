// Lets the request continue only if an admin is logged in
function requireAdmin(req, res, next) {
  if (req.session && req.session.adminId) {
    return next();
  }
  res.status(401).json({ error: 'Please log in as admin' });
}

module.exports = requireAdmin;
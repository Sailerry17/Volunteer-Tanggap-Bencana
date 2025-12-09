function isLoggedIn(req, res, next) {
  if (req.isAuthenticated()) return next();
  res.status(401).send({ message: "Unauthorized, login required" });
}

module.exports = isLoggedIn;

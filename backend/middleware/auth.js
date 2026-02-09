const isAuth = (req, res, next) => {
  if (req.isAuthenticated()) return next();
  res.status(401).json({ message: "Unauthorized" });
}

const isGuest = (req, res, next) => {
  if(req.isAuthenticated()){
      return res.status(403).json({ message: "Already logged in" });
  }
  next();
}

const isAdmin = (req, res, next) => {
  if(req.user.admin){
    next();
  } else {
    res.status(401).json({ message: "Unauthorized" });
  }
}

module.exports = {
  isAuth,
  isGuest,
  isAdmin
}
const {Router} = require('express');
const passport = require("passport");
const rateLimiter = require("express-rate-limit");
const router = Router();

router.get("/me", (req, res) => {
  if (!req.isAuthenticated()) {
    return res.status(401).json({ user: null });
  }

  res.json({
    user: {
      id: req.user.id,
      username: req.user.username
    }
  });
});

const loginRateLimiter = rateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 10
});

router.post("/login", loginRateLimiter, (req, res, next) => {
  passport.authenticate("local", (err, user, info) => {
    if (err) return next(err);

    if (!user) {
      return res.status(401).json({
        success: false,
        message: "Invalid credentials"
      });
    }

    req.login(user, (err) => {
      if (err) return next(err);

      return res.json({
        success: true,
        user: {
          id: user.id,
          email: user.username
        }
      });
    });
  })(req, res, next);
});

router.post("/logout", (req, res) => {
  req.logout(() => {
    res.json({ success: true });
  });
});

module.exports = router;
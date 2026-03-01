if(process.env.NODE_ENV !== 'production'){
  require('dotenv').config();
}
const express = require('express');
const path = require ("node:path");
const session = require("express-session");
const sessionStore = require("connect-pg-simple")(session);
const passport = require("passport");
const pool = require("./db/pool.js");
const passportConfig = require("./passport-config.js");
const cors = require("cors");

const projectsRouter = require("./routes/projectsRoute.js");
const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));


app.use(express.urlencoded({extended: true}));
app.use(express.json());
// app.use(express.static(path.join(__dirname, "uploads")));
app.use('/api/uploads', express.static('uploads'));


app.use(session({
  store: new sessionStore({
    pool : pool,
    tableName : 'session'
  }),
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: "lax",
    maxAge: 24 * 60 * 60 * 1000
  }
}));

passportConfig(passport);
app.use(passport.session());


app.use('/api/projects', projectsRouter);

app.get("/me", (req, res) => {
  // console.log("din /me",req.user);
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

const { body, validationResult, matchedData } = require("express-validator");
const validateContact = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required.")
    .custom(value => {
      const nameRegex = /^[a-zăîâșțĂÎÂȘȚ][a-zîâșțĂÎÂȘȚ\s\-\']*[a-zîâșțĂÎÂȘȚ]$/i;
      if(!nameRegex.test(value)){
        throw new Error("Name can only contain letters, spaces, hyphens and apostrophes.");
      }
      return true;
    }),
  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required.")
    .isEmail()
    .withMessage("Email must follow this format: example@email.dom"),
  body("message")
    .trim()
    .notEmpty()
    .withMessage("Message is required."),
];

app.post("/email", validateContact, (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    console.log("uite aicea erori", errors.array());
    return res.status(400).json({success: false, validationErrors: errors.array()});
  }

  try {
    const { name, email, message } = matchedData(req);
    const reqBody = { name, email, message }
    
    console.log("uite aicea contactu", reqBody);
    res.json({success: true, message: "Sent successfully!" });
    // throw new Error("Something went wrong. Please try again later.");
  } catch (err) {
    next(err);
  }
  // res.end();
});

app.post("/admin/login", (req, res, next) => {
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

app.post("/admin/logout", (req, res) => {
  req.logout(() => {
    res.json({ success: true });
  });
});


app.use((err, req, res, next) => {
  console.log("suntem in index.js error handler", err);
  // aici tre sa fac mai mult decat console.log
  // tre sa salvez undeva err, ca sa pot sa ma uit la el mai indeaproape

  const status = err.statusCode || 500;

  res.status(status).json({
    success: false,
    message: err.message || "Something went wrong."
  });
});


const PORT = 8080;

app.listen(PORT, (err) => {
  if(err){
    throw err;
  }
  console.log('Server running on port ' + PORT);
});
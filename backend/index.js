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

const {createError} = require('./db/queries.js');
const projectsRouter = require("./routes/projectsRoute.js");
const errorsRouter = require("./routes/errorsRoute.js");
const contactsRouter = require("./routes/contactsRoute.js");
const { backendErrorPost } = require('./controllers/errorsController.js');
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
app.use('/api/errors', errorsRouter);
app.use('/api/contacts', contactsRouter);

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


app.use(backendErrorPost);


const PORT = 8080;

app.listen(PORT, (err) => {
  if(err){
    throw err;
  }
  console.log('Server running on port ' + PORT);
});
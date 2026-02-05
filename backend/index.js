if(process.env.NODE_ENV !== 'production'){
  require('dotenv').config();
}
const express = require('express');
const path = require ("node:path");
const session = require("express-session");
const sessionStore = require("connect-pg-simple")(session);
const passport = require("passport");
const {pool} = require("./db/pool.js");
const passportConfig = require("./passport-config.js");

const projectsRouter = require("./routes/projectsRoute.js");
const app = express();


app.use(express.urlencoded({extended: true}));
app.use(express.json());
// app.use(express.static(path.join(__dirname, "uploads")));
app.use('/api/uploads', express.static('uploads'));

passportConfig(passport);

app.use(session({
  store: new sessionStore({
    pool : pool,
    tableName : 'session'
  }),
  secret: process.env.SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: { maxAge: 24 * 60 * 60 * 1000 } // 1 day
}));
app.use(passport.session());




app.use((req, res, next) => {
  if(req.isAuthenticated()){
    res.locals.user = req.user;
  }
  next();
});

const isAuth = (req, res, next) => {
  if(req.isAuthenticated()){
    next();
  } else {
    res.status(401).redirect("/")
  }
}

const isNotAuth = (req, res, next) => {
	if(req.isAuthenticated()){
			return res.redirect('/');
	}
	next();
}

const isAdmin = (req, res, next) => {
  if(req.user.admin){
    next();
  } else {
    res.status(401).redirect("/")
  }
}

app.use('/api/projects', projectsRouter);

app.get("/login", isNotAuth, (req, res) => {res.render("login")});
app.post("/login", passport.authenticate("local", {
  successRedirect: "/",
  failureRedirect: "/login",
  failureFlash: true
}));
app.get("/logout", isAuth, (req, res, next) => {
  req.logout((err) => {
    if (err) {
      return next(err);
    }
    res.redirect("/");
  });
});



const PORT = 8080;

app.listen(PORT, (err) => {
  if(err){
    throw err;
  }
  console.log('Server running on port ' + PORT);
});
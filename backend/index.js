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
const rateLimiter = require("express-rate-limit");
const helmet = require("helmet");
const hpp = require('hpp');
const rfs = require("rotating-file-stream");
const morgan = require("morgan");


const projectsRouter = require("./routes/projectsRoute.js");
const errorsRouter = require("./routes/errorsRoute.js");
const contactsRouter = require("./routes/contactsRoute.js");
const authRouter = require("./routes/authRoute.js");
const { backendErrorPost } = require('./controllers/errorsController.js');
const app = express();

// app.set("trust proxy", 1); // de activat daca il hostez dupa un reverse proxy e.g. nginx, cludflare, render, railway, vercel
// in caz contrar:
// secure cookies fail
// rate limiting breaks
// wrong client IP logged

// 1. helmet
app.use(helmet());

// 2. cors
app.use(cors({
  origin: process.env.FRONTEND_URL,
  credentials: true
}));

// 3. morgan + rfs
const accessLogStream = rfs.createStream("access.log", {
  interval: "1d",
  path: "./logs"
});

app.use(morgan("combined", { stream: accessLogStream }));

// 3. rate limiter
const apiLimiter = rateLimiter({
  windowMs: 15 * 60 * 1000,
  max: 200
});
app.use('/api', apiLimiter);

// 4. body parsers
app.use(express.urlencoded({extended: true, limit: "10kb"}));
app.use(express.json({limit: "10kb"}));
app.use('/api/uploads', express.static(path.join(__dirname, 'uploads')));

// 5. hpp
app.use(hpp());

// 6. sessions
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
    secure: process.env.NODE_ENV === "production",
    maxAge: 24 * 60 * 60 * 1000
  }
}));

// 7. passport
passportConfig(passport);
app.use(passport.session());

// 8. routes
app.use('/api/v1/projects', projectsRouter);
app.use('/api/v1/errors', errorsRouter);
app.use('/api/v1/contacts', contactsRouter);
app.use('/api/v1/auth', authRouter);

app.get('/api', (req, res) => {
  res.json({
    "versions": ["v1"]
  });
});

// 9. error middleware
app.use(backendErrorPost);


const PORT = process.env.PORT || 8080;

app.listen(PORT, (err) => {
  if(err){
    throw err;
  }
  console.log('Server running on port ' + PORT);
});
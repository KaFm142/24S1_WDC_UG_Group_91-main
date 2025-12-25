var express = require('express');
var mysql = require('mysql2');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var session = require('express-session');
var nodemailer = require('nodemailer');

var indexRouter = require('./routes/index');
var authRouter = require('./routes/auth');
var usersRouter = require('./routes/users');
var apiRouter = require('./routes/api/api');
var apiOrgRouter = require('./routes/api/org');
var apiUserRouter = require('./routes/api/users');
var adminRouter = require('./routes/admin');
var managerRouter = require('./routes/manager');

const { authenticate, permission } = require('./middleware/auth');


var app = express();

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

// Setting views templates folder
app.set('views', path.join(__dirname, 'public/templates'));
app.set('view engine', 'ejs');
app.engine('html', require('ejs').renderFile);

// db
var dbConnectionPool = mysql.createPool({
	host: '127.0.0.1',
	user: 'db',
	password: '',
	database: "db",
});

// session
app.use(session({
	secret: "supersecretsecret",
	resave: false,
	saveUninitialized: true,
	cookie: { secure: false }
}));


// middleware
app.use(function (req, res, next) {
	req.pool = dbConnectionPool;
	next();
});

// Routing
app.use('/', indexRouter);
app.use('/api', apiRouter);
app.use('/auth', authRouter);
app.use('/api/orgs', apiOrgRouter);
app.use('/api/users', apiUserRouter);
app.use('/', authenticate, permission('manager', 'admin', 'user'), usersRouter);
app.use('/manager', authenticate, permission('manager', 'admin'), managerRouter);
app.use('/admin', authenticate, permission('admin'), adminRouter);



module.exports = app;

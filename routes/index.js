var express = require('express');
var router = express.Router();


// SITE
router.get('/', function (req, res, next) {
	res.render('user/discovery.html');
});

router.get('/discovery', function (req, res, next) {
	res.render('user/discovery.html');
});

router.get('/displayAll', function (req, res, next) {
	res.render('user/allEventsOrg.html');
});

router.get('/login', function (req, res, next) {
	req.session.username = null;
	req.session.destroy((err) => {
		if (err) {
			return next(err);
		}
		res.render('site/login.html');
	});
});


router.get('/forgot-password', function (req, res, next) {
	res.render('site/forgotPassword.html');
});

router.get('/register', function (req, res, next) {
	res.render('site/register.html');
});

router.get('/contact-us', function (req, res, next) {
	res.render('site/contactUs.html');
});

router.get('/organisations', function (req, res, next) {
	res.render('user/myOrgs.html');
});

router.get('/events', function (req, res, next) {
	res.render('user/myEvents.html');
});




module.exports = router;

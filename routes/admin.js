var express = require('express');
var router = express.Router();

// ADMIN SITE
router.get('/', function (req, res, next) {
	req.session.org = null;
	res.render('admin/manageOrgs.html');
});

router.get('/orgs', function (req, res, next) {
	res.render('admin/manageOrgs.html');
});



router.get('/orgs/new', function (req, res, next) {
	res.render('admin/createOrgs.html');
});

router.get('/users', function (req, res, next) {
	res.render('admin/manageUsers.html');
});


router.get('/users/:username', function (req, res, next) {
	const username = req.params.username;
	if (username) {
		res.render('admin/modifyUsers.html');
	} else {
		res.render('admin/modifyUsers.html');
	}

});

module.exports = router;

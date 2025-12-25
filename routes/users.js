var express = require('express');
var router = express.Router();

// USER SITE
router.get('/settings', function (req, res, next) {
    res.render('site/settings.html');
});

router.get('/newsfeed', function (req, res, next) {
    res.render('user/newsfeed.html');
});

router.get('/my-organisations', function (req, res, next) {
    res.render('user/myOrgs.html');
});

router.get('/my-events', function (req, res, next) {
    res.render('user/myEvents.html');
});

router.get('/organisation', function (req, res, next) {
    const orgID = req.query.id;
    if (orgID) {
        res.render('user/organisationPage.html', { orgID: orgID });
    } else {
        res.render('user/organisationPage.html');
    }
});


router.get('/event', function (req, res, next) {
    const eventID = req.query.id;
    if (eventID) {
        res.render('user/eventPage.html', { eventID: eventID });
    } else {
        res.render('user/eventPage.html');
    }
});

module.exports = router;

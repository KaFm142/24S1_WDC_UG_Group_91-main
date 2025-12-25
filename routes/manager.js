var express = require('express');
var router = express.Router();
const queryData = require('./utils/queryData');
const send_mail = require('./utils/sendMail');
const multer = require('multer');
const path = require('path');
const fs = require('fs-extra');

// MANAGER SITE
//routes
router.get('/', function (req, res, next) {
	res.render('site/org.html');
});

router.get('/members', function (req, res, next) {
	res.render('manager/manageMembers.html');
});

router.get('/posts', function (req, res, next) {
	res.render('manager/managePosts.html');
});

router.get('/events', function (req, res, next) {
	res.render('manager/manageEvents.html');
});

router.get('/edit/event', function (req, res, next) {
	res.render('manager/modifyEvent.html');
});

router.get('/edit/post', function (req, res, next) {
	res.render('manager/modifyPost.html');
});

router.get('/edit/org', function (req, res, next) {
	res.render('manager/modifyOrg.html');
});

//get event information
router.get('/edit/event/get/:id', function (req, res, next) {
	var eventID = req.params.id;
	var queryString = `SELECT * FROM events WHERE event_id = "${eventID}";`;
	queryData(req, queryString)
		.then(events => res.json(events))
		.catch(error => res.status(500).send(error.message));
});

//get post information
router.get('/edit/post/get/:id', function (req, res, next) {
	var postID = req.params.id;
	var queryString = `SELECT title, text, status, organisation_id FROM posts WHERE post_id = "${postID}";`;
	queryData(req, queryString)
		.then(events => res.json(events))
		.catch(error => res.status(500).send(error.message));
});

//make new event
router.post('/edit/event/new', function (req, res, next) {
	var org = req.body.oOrg;
	var name = req.body.oName;
	var datetimeLocal = req.body.oDate;
	var location = req.body.oLocation;
	var summary = req.body.oSummary;
	var description = req.body.oDescription;
	var status = req.body.oStatus;
	var queryString = `INSERT INTO events (organisation_id, name, datetime, location, summary, description, status) VALUES(${org}, "${name}", "${datetimeLocal}", "${location}", "${summary}", "${description}", "${status}");`;
	queryData(req, queryString)
		.then(events => res.json(events))
		.catch(error => res.status(500).send(error.message));
});

//edit existing event
router.post('/edit/event/update', function (req, res, next) {
	var id = req.body.oID;
	var name = req.body.oName;
	var datetimeLocal = req.body.oDate;
	var location = req.body.oLocation;
	var summary = req.body.oSummary;
	var description = req.body.oDescription;
	var status = req.body.oStatus;
	var queryString = `UPDATE events SET name = "${name}", datetime = "${datetimeLocal}", location = "${location}", summary = "${summary}", description = "${description}", status = "${status}" WHERE event_id = "${id}";`;
	queryData(req, queryString)
		.then(events => res.json(events))
		.catch(error => res.status(500).send(error.message));
});

//make new post
router.post('/edit/post/new', function (req, res, next) {
	var org = req.body.oOrg;
	var title = req.body.oTitle;
	var content = req.body.oContent;
	var status = req.body.oStatus;
	var timeNow = new Date();
	var timestamp = `${timeNow.toJSON()}`;
	timestamp = timestamp.replace("T", " ");
	timestamp = timestamp.replace("Z", "");
	var queryString = `INSERT INTO posts (organisation_id, title, text, status, timestamp) VALUES(${org}, "${title}", "${content}", "${status}", "${timestamp}");`;
	queryData(req, queryString)
		.then(events => res.json(events))
		.catch(error => res.status(500).send(error.message));
});

//edit existing post
router.post('/edit/post/update', function (req, res, next) {
	var id = req.body.oID;
	var title = req.body.oTitle;
	var content = req.body.oContent;
	var status = req.body.oStatus;
	var timeNow = new Date();
	var timestamp = `${timeNow.toJSON()}`;
	timestamp = timestamp.replace("T", " ");
	timestamp = timestamp.replace("Z", "");
	var queryString = `UPDATE posts SET title = "${title}", text = "${content}", status = "${status}", timestamp = "${timestamp}" WHERE post_id = "${id}";`;
	queryData(req, queryString)
		.then(events => res.json(events))
		.catch(error => res.status(500).send(error.message));
});

//edit existing org information
router.post('/edit/org/update', function (req, res, next) {
	var id = req.body.oID;
	var name = req.body.oName;
	var des = req.body.oDes;
	var queryString = `UPDATE organisations SET name = "${name}", description = "${des}" WHERE organisation_id = "${id}";`;
	queryData(req, queryString)
		.then(events => res.json(events))
		.catch(error => res.status(500).send(error.message));
});

//get events
router.get('/api/organisations/:orgID/events', function (req, res, next) {
	var orgID = req.params.orgID;
	var queryString;
	if (!req.query.limit)
		queryString = `SELECT events.event_id, events.name, events.summary, events.description, events.datetime, events.location, events.status FROM events INNER JOIN organisations ON events.organisation_id = organisations.organisation_id WHERE events.organisation_id = "${orgID}" ORDER BY datetime;`;
	else
		queryString = `SELECT events.event_id, events.name, events.summary, events.description, events.datetime, events.location, events.status FROM events INNER JOIN organisations ON events.organisation_id = organisations.organisation_id WHERE events.organisation_id = "${orgID}" ORDER BY datetime LIMIT ${req.query.limit};`;
	queryData(req, queryString)
		.then(events => res.json(events))
		.catch(error => res.status(500).send(error.message));
});

//get posts
router.get('/api/organisations/:orgID/posts', function (req, res, next) {
	var orgID = req.params.orgID;
	var queryString = `SELECT * FROM posts INNER JOIN organisations ON posts.organisation_id = organisations.organisation_id WHERE posts.organisation_id = "${orgID}" ORDER BY timestamp DESC;`;
	queryData(req, queryString)
		.then(events => res.json(events))
		.catch(error => res.status(500).send(error.message));
});

//get members
router.get('/api/organisations/:orgID/members', function (req, res, next) {
	var orgID = req.params.orgID;
	var queryString = `SELECT DISTINCT users.username, users.first_name, users.last_name, users.role_id FROM organisation_records INNER JOIN organisations ON organisation_records.organisation_id = organisations.organisation_id INNER JOIN users ON organisation_records.user_id = users.username WHERE organisation_records.organisation_id = "${orgID}" ORDER BY users.role_id DESC;`;
	queryData(req, queryString)
		.then(events => res.json(events))
		.catch(error => res.status(500).send(error.message));
});

//deleting things
//delete member
//should have a check that member to be deleted is not a manager or admin and is part of user's org
router.get('/api/organisations/:orgID/delMember/:mID', function (req, res, next) {
	var orgID = req.params.orgID;
	var mid = req.params.mID;
	var queryString = `DELETE FROM organisation_records WHERE user_id = "${mid}" AND organisation_id = "${orgID}";`;
	queryData(req, queryString)
		.then(events => res.json(events))
		.catch(error => res.status(500).send(error.message));
});

router.get('/api/organisations/:orgID/delEvent/:eID', function (req, res, next) {
	var orgID = req.params.orgID;
	var eid = req.params.eID;
	var queryString = `DELETE FROM events WHERE event_id = "${eid}" AND organisation_id = "${orgID}";`;
	queryData(req, queryString)
		.then(events => res.json(events))
		.catch(error => res.status(500).send(error.message));
});

router.get('/api/organisations/:orgID/delPost/:pID', function (req, res, next) {
	var orgID = req.params.orgID;
	var pid = req.params.pID;
	var queryString = `DELETE FROM posts WHERE post_id = "${pid}" AND organisation_id = "${orgID}";`;
	queryData(req, queryString)
		.then(events => res.json(events))
		.catch(error => res.status(500).send(error.message));
});

//email when new event is created
router.post('/email/newEvent', function (req, res, next) {
	var org = req.body.oOrg;
	var orgName = req.body.oOrgName;
	var name = req.body.oName;
	var date = req.body.oDate;
	var location = req.body.oLocation;
	var description = req.body.oDescription;
	var queryString = `SELECT email FROM users INNER JOIN organisation_records ON users.username = organisation_records.user_id WHERE organisation_id = "${org}" AND event_notification = "1";`;
	queryData(req, queryString)
		.then(emails => {
			const emailPromises = emails.map(email =>
				send_mail("vollies91@gmail.com", `${email.email}`, `New Event From ${orgName} - ${name}`,
					`${orgName}:\n${name}\n${date}\n${location}\n${description}`));
			return Promise.all(emailPromises);
		})
		.then(() => res.status(200).send())
		.catch(error => {
			res.status(500).send(error.message);
		});
});

router.post('/email/newPost', function (req, res, next) {
	var org = req.body.oOrg;
	var orgName = req.body.oOrgName;
	var title = req.body.oTitle;
	var content = req.body.oContent;
	var queryString = `SELECT email FROM users INNER JOIN organisation_records ON users.username = organisation_records.user_id WHERE organisation_id = "${org}" AND post_notification = "1";`;
	queryData(req, queryString)
		.then(emails => {
			const emailPromises = emails.map(email =>
				send_mail("vollies91@gmail.com", `${email.email}`, `New Post From ${orgName} - ${title}`,
					`${orgName}:\n${content}`));
			return Promise.all(emailPromises);
		})
		.then(() => res.status(200).send())
		.catch(error => res.status(500).send(error.message));
});

//image upload
var fileDest = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, '../public/images/temp/'));
    },
    filename: function (req, file, cb) {
        cb(null, `${req.session.username}.png`);
    }
});
var upload = multer({ storage: fileDest });

router.get('/clearTempImgs', function (req, res, next) {
	var username = req.session.username;
    var imageSource = path.join(__dirname, `../public/images/temp/${username}.png`);
    fs.pathExists(imageSource)
        .then(exists => {
            if (exists) return fs.remove(imageSource);
        })
        .then(() => fs.pathExists(path.join(__dirname, `../public/images/temp/${username}Header.png`)))
        .then(exists => {
            if (exists) return fs.remove(path.join(__dirname, `../public/images/temp/${username}Header.png`));
        })
        .then(() => fs.pathExists(path.join(__dirname, `../public/images/temp/${username}Logo.png`)))
        .then(exists => {
            if (exists) return fs.remove(path.join(__dirname, `../public/images/temp/${username}Logo.png`));
        })
        .then(() => res.status(200).send())
        .catch(error => res.status(500).send(error.message));
});

router.post('/imageUpload/new', upload.single('picture'), function (req, res, next) {
	res.status(200).send();
});

router.get('/imageUpload/tempHeader', function (req, res, next) {
	var username = req.session.username;
    var imageSource = path.join(__dirname, `../public/images/temp/${username}.png`);
    var imageDest = path.join(__dirname, `../public/images/temp/${username}Header.png`);
    fs.move(imageSource, imageDest, { overwrite: true })
        .then(() => res.status(200).send())
        .catch(error => res.status(500).send(error.message));
});

router.get('/imageUpload/tempLogo', function (req, res, next) {
	var username = req.session.username;
    var imageSource = path.join(__dirname, `../public/images/temp/${username}.png`);
    var imageDest = path.join(__dirname, `../public/images/temp/${username}Logo.png`);
    fs.move(imageSource, imageDest, { overwrite: true })
        .then(() => res.status(200).send())
        .catch(error => res.status(500).send(error.message));
});

router.get('/imageUpload/moveEvent', function (req, res, next) {
	var username = req.session.username;
    var id = req.query.id;
    if (id === "new") {
        var orgID = req.query.orgID;
        var queryString = `SELECT event_id FROM events WHERE organisation_id = "${orgID}" ORDER BY event_id DESC LIMIT 1;`;
        queryData(req, queryString)
            .then(queryRes => {
                id = queryRes[0].event_id;
                var imageSource = path.join(__dirname, `../public/images/temp/${username}.png`);
                var imageDest = path.join(__dirname, `../public/images/events/${id}.png`);
                return fs.pathExists(imageSource)
                    .then(exists => {
                        if (exists) return fs.move(imageSource, imageDest, { overwrite: true });
                    })
                    .then(() => res.status(200).send());
            })
            .catch(error => res.status(500).send(error.message));
    } else {
        var imageSource = path.join(__dirname, `../public/images/temp/${username}.png`);
        var imageDest = path.join(__dirname, `../public/images/events/${id}.png`);
        fs.pathExists(imageSource)
            .then(exists => {
                if (exists) return fs.move(imageSource, imageDest, { overwrite: true });
            })
            .then(() => res.status(200).send())
            .catch(error => res.status(500).send(error.message));
    }
});

router.get('/imageUpload/movePost', function (req, res, next) {
	var username = req.session.username;
    var id = req.query.id;
    if (id === "new") {
        var orgID = req.query.orgID;
        var queryString = `SELECT post_id FROM posts WHERE organisation_id = "${orgID}" ORDER BY post_id DESC LIMIT 1;`;
        queryData(req, queryString)
            .then(queryRes => {
                id = queryRes[0].post_id;
                var imageSource = path.join(__dirname, `../public/images/temp/${username}.png`);
                var imageDest = path.join(__dirname, `../public/images/posts/${id}.png`);
                return fs.pathExists(imageSource)
                    .then(exists => {
                        if (exists) return fs.move(imageSource, imageDest, { overwrite: true });
                    })
                    .then(() => res.status(200).send());
            })
            .catch(error => res.status(500).send(error.message));
    } else {
        var imageSource = path.join(__dirname, '../public/images/temp/temp.png');
        var imageDest = path.join(__dirname, `../public/images/posts/${id}.png`);
        fs.pathExists(imageSource)
            .then(exists => {
                if (exists) return fs.move(imageSource, imageDest, { overwrite: true });
            })
            .then(() => res.status(200).send())
            .catch(error => res.status(500).send(error.message));
    }
});

router.get('/imageUpload/moveOrg', function (req, res, next) {
	var username = req.session.username;
    var id = req.query.id;
    if (id == "new") {
        var queryString = `SELECT organisation_id FROM organisations ORDER BY organisation_id DESC LIMIT 1;`;
		queryData(req, queryString)
            .then(queryRes => {
                id = queryRes[0].organisation_id;
                var imageSource = path.join(__dirname, `../public/images/temp/${username}Header.png`);
				var imageDest = path.join(__dirname, `../public/images/orgs/headers/${id}.png`);
				fs.pathExists(imageSource)
				.then(exists => {
					if (exists) return fs.move(imageSource, imageDest, { overwrite: true });
				})
				.then(() => fs.pathExists(path.join(__dirname, `../public/images/temp/${username}Logo.png`)))
				.then(exists => {
					if (exists) return fs.move(path.join(__dirname, `../public/images/temp/${username}Logo.png`), path.join(__dirname, `../public/images/orgs/profiles/${id}.png`), { overwrite: true });
				})
				.then(() => res.status(200).send());
            })
            .catch(error => res.status(500).send(error.message));
	}
	else {
		var imageSource = path.join(__dirname, `../public/images/temp/${username}Header.png`);
		var imageDest = path.join(__dirname, `../public/images/orgs/headers/${id}.png`);
		fs.pathExists(imageSource)
			.then(exists => {
				if (exists) return fs.move(imageSource, imageDest, { overwrite: true });
			})
			.then(() => fs.pathExists(path.join(__dirname, `../public/images/temp/${username}Logo.png`)))
			.then(exists => {
				if (exists) return fs.move(path.join(__dirname, `../public/images/temp/${username}Logo.png`), path.join(__dirname, `../public/images/orgs/profiles/${id}.png`), { overwrite: true });
			})
			.then(() => res.status(200).send())
			.catch(error => res.status(500).send(error.message));
	}
});

module.exports = router;

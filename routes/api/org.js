var express = require('express');
var router = express.Router();
const queryData = require('../utils/queryData');
const argon2 = require('argon2');
const send_mail = require('../utils/sendMail');

// Get specific organisation
router.get('/:ID', function (req, res, next) {
	var ID = req.params.ID;
	var queryString = `SELECT * FROM organisations WHERE organisation_id = ${ID}`;
	queryData(req, queryString)
		.then(org => res.json(org))
		.catch(error => res.status(500).send(error.message));
});

// All events of a specific org
router.get('/:orgID/events', function (req, res, next) {
	var orgID = req.params.orgID;
	var queryString = `SELECT events.event_id, events.name, events.summary, events.description, events.datetime, events.location, events.status FROM events INNER JOIN organisations ON events.organisation_id = organisations.organisation_id WHERE events.organisation_id = "${orgID}" ORDER BY datetime;`;
	queryData(req, queryString)
		.then(events => res.json(events))
		.catch(error => res.status(500).send(error.message));
});

// All posts of a specific org
router.get('/:orgID/posts', function (req, res, next) {
	var orgID = req.params.orgID;
	var queryString = `SELECT * FROM posts INNER JOIN organisations ON posts.organisation_id = organisations.organisation_id WHERE posts.organisation_id = "${orgID}" ORDER BY timestamp;`;
	queryData(req, queryString)
		.then(events => res.json(events))
		.catch(error => res.status(500).send(error.message));
});

// delete org
router.get('/:id/delete', function (req, res, next) {
	const orgId = req.params.id;
	const query = 'DELETE FROM organisations WHERE organisation_id = ?';
	queryData(req, query, [orgId])
		.then(() => res.sendStatus(200))
		.catch(error => res.status(500).send(error.message));
});

router.post('/new', function (req, res, next) {
	const { name, description } = req.body;
	const query = `INSERT INTO organisations (name, description) VALUES (?, ?)`;
	queryData(req, query, [name, description])
		.then(() => res.status(200).json({ message: 'Organisation created successfully' }))
		.catch(error => res.status(500).send(error.message));
});

// modify org - redirect to manager site
router.post('/:id/modify', function (req, res, next) {
	const orgId = req.params.id;
	const username = req.session.username;
	req.session.org = orgId;
	const checkUserQuery = `
        SELECT * FROM organisation_records
        WHERE user_id = ? AND organisation_id = ?
    `;
	queryData(req, checkUserQuery, [username, orgId])
		.then(checkResult => {
			if (checkResult.length === 0) {
				const insertAdminQuery = `
                    INSERT INTO organisation_records (user_id, organisation_id)
                    VALUES (?, ?)
                `;
				return queryData(req, insertAdminQuery, [username, orgId]);
			}
		})
		.then(() => res.status(200).json({ message: 'Success' }))
		.catch(error => res.status(500).send(error.message));
});

module.exports = router;

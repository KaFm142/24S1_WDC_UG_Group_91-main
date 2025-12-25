var express = require('express');
var router = express.Router();
const queryData = require('../utils/queryData');
const argon2 = require('argon2');
const send_mail = require('../utils/sendMail');
const multer = require('multer');
const path = require('path');
router.use(express.json());

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, '../../public/images/users/'));
    },
    filename: function (req, file, cb) {
        const username = req.params.username;
        cb(null, `${username}.png`);
    }
});

const upload = multer({ storage: storage });

//upload profile pic
router.post('/users/:username/upload', upload.single('profilePicture'), async function (req, res, next) {
    try {
        res.status(200).json({ message: 'Profile picture uploaded successfully!' });
    } catch (error) {
        res.status(500).send(error.message);
    }
});

// submit contact us
router.post('/contact-us', async function (req, res, next) {
    const { name, email, message } = req.body;
    const subject = 'Contact Us Form Submission';

    try {
        await send_mail(email, "vollies91@gmail.com", subject, `Name: ${name}\nEmail: ${email}\nMessage: ${message}`);
        await send_mail("vollies91@gmail.com", email, `Copy of your submission: ${subject}`, `Name: ${name}\nEmail: ${email}\nMessage: ${message}`);
        res.status(200).json({ message: 'Emails sent successfully.' });
    } catch (error) {
        console.error('Error sending emails:', error.message);
        res.status(500).json({ error: error.message });
    }
});


// Add manager to organization records
router.post('/addManagerToOrg/:orgId/:username', function (req, res, next) {
	const orgId = req.params.orgId;
	const username = req.params.username;

	const insertRecordQuery = `
        INSERT INTO organisation_records (user_id, organisation_id, post_notification, event_notification)
        VALUES (?, ?, FALSE, FALSE);
    `;

	queryData(req, insertRecordQuery, [username, orgId])
		.then(() => {
			res.status(200).json({ message: `Manager ${username} added to organization ${orgId} successfully` });
		})
		.catch(error => {
			console.error('Error adding manager to organization records:', error);
			res.status(500).json({ error: error.message });
		});
});
// get all organisation
router.get('/allOrganisations', function (req, res, next) {
	queryData(req, 'SELECT * FROM organisations')
		.then(orgs => res.json(orgs))
		.catch(error => res.status(500).send(error.message));
});

// load all organisation that user in
router.get('/organisations', function (req, res, next) {
	const user_id = req.session.username;
	queryData(req, `
        SELECT organisations.*
        FROM organisations
        JOIN organisation_records ON organisations.organisation_id = organisation_records.organisation_id
        WHERE organisation_records.user_id = ?
    `, [user_id])
		.then(org => res.json(org))
		.catch(error => res.status(500).send(error.message));
});

//get info on one organisation
router.get('/org/:orgID', function (req, res, next) {
	const orgID = req.params.orgID;
	queryData(req, `SELECT * FROM organisations WHERE organisation_id = ?`, [orgID])
		.then(org => res.json(org))
		.catch(error => res.status(500).send(error.message));
});

// delete user from organisation or add user to organisation
router.post('/join/:id', function (req, res, next) {
	const orgId = req.params.id;
	const username = req.session.username;
	const checkUserQuery = `
        SELECT * FROM organisation_records
        WHERE user_id = ? AND organisation_id = ?
    `;
	queryData(req, checkUserQuery, [username, orgId])
		.then(checkResult => {
			if (checkResult.length === 0) {
				const insertMembershipQuery = `
                    INSERT INTO organisation_records (user_id, organisation_id, post_notification, event_notification)
                    VALUES (?, ?, FALSE, FALSE);
                `;
				return queryData(req, insertMembershipQuery, [username, orgId])
					.then(() => res.status(200).json({ message: 'Joined organization successfully' }));
			} else {
				const deleteMembershipQuery = `
                    DELETE FROM organisation_records
                    WHERE user_id = ? AND organisation_id = ?
                `;
				return queryData(req, deleteMembershipQuery, [username, orgId])
					.then(() => res.status(200).json({ message: 'Left organization successfully' }));
			}
		})
		.catch(error => res.status(500).json({ error: error.message }));
});

// RSVP for user or cancel it
router.post('/rsvp/:id', function (req, res, next) {
	const eventID = req.params.id;
	const username = req.session.username;
	const checkUserQuery = `
        SELECT * FROM event_rsvps
        WHERE user_id = ? AND event_id = ?
    `;
	queryData(req, checkUserQuery, [username, eventID])
		.then(checkResult => {
			if (checkResult.length === 0) {
				const insertEventRSVP = `
                    INSERT INTO event_rsvps (user_id, event_id)
                    VALUES (?, ?)
                `;
				return queryData(req, insertEventRSVP, [username, eventID])
					.then(() => res.status(200).json({ message: 'RSVP successful' }));
			} else {
				const deleteEventRSVP = `
                    DELETE FROM event_rsvps
                    WHERE user_id = ? AND event_id = ?
                `;
				return queryData(req, deleteEventRSVP, [username, eventID])
					.then(() => res.status(200).json({ message: 'RSVP canceled' }));
			}
		})
		.catch(error => res.status(500).json({ error: error.message }));
});

// Get all events
router.get('/allEvents', function (req, res, next) {
	queryData(req, 'SELECT * FROM events')
		.then(events => res.json(events))
		.catch(error => res.status(500).send(error.message));
});

// Get events that user RSVP
router.get('/events', function (req, res, next) {
	const userID = req.session.username;
	queryData(req, `
        SELECT events.*
        FROM events
        JOIN event_rsvps ON events.event_id = event_rsvps.event_id
        WHERE event_rsvps.user_id = ?
    `, [userID])
		.then(events => res.json(events))
		.catch(error => res.status(500).send(error.message));
});

// Get specific events
router.get('/events/:ID', function (req, res, next) {
	const ID = req.params.ID;
	queryData(req, `SELECT * FROM events WHERE event_id = ?`, [ID])
		.then(event => res.json(event))
		.catch(error => res.status(500).send(error.message));
});

// Get all posts
router.get('/posts', function (req, res, next) {
	queryData(req, 'SELECT * FROM posts')
		.then(posts => res.json(posts))
		.catch(error => res.status(500).send(error.message));
});

// specific post
router.get('/posts/:id', function (req, res, next) {
	const id = req.params.id;
	queryData(req, `SELECT * FROM posts INNER JOIN organisations ON posts.organisation_id = organisations.organisation_id WHERE posts.post_id = ?`, [id])
		.then(posts => res.json(posts))
		.catch(error => res.status(500).send(error.message));
});

// Get user notification status
router.get('/organisation_records/:orgID', function (req, res, next) {
	const userID = req.session.username;
	const orgID = req.params.orgID;
	queryData(req, `
        SELECT post_notification, event_notification
        FROM organisation_records
        WHERE user_id = ? AND organisation_id = ?
    `, [userID, orgID])
		.then(result => {
			const { post_notification, event_notification } = result[0];
			let notification = 0;
			if (post_notification === 0 && event_notification === 0) {
				notification = 0;
			} else if (post_notification === 1 && event_notification === 1) {
				notification = 1;
			} else if (post_notification === 0 && event_notification === 1) {
				notification = 2;
			} else if (post_notification === 1 && event_notification === 0) {
				notification = 3;
			}
			res.json(notification);
		})
		.catch(error => res.status(500).send(error.message));
});

// Save notification status
router.put('/organisation_records/:orgID', function (req, res, next) {
	const userID = req.session.username;
	const orgID = req.params.orgID;
	const { postN, eventN } = req.body;
	const query = `
        UPDATE organisation_records
        SET post_notification = ?, event_notification = ?
        WHERE user_id = ? AND organisation_id = ?
    `;
	queryData(req, query, [postN, eventN, userID, orgID])
		.then(() => res.status(200).json({ message: 'Notification status updated successfully' }))
		.catch(error => res.status(500).send(error.message));
});

// Get org of manager
router.get('/getOrg', function (req, res, next) {
	const username = req.session.username;
	let queryString;
	if (req.session.role == "admin" && req.session.org) {
		const orgId = req.session.org;
		queryString = `SELECT organisations.organisation_id FROM organisation_records INNER JOIN users ON organisation_records.user_id = users.username INNER JOIN organisations ON organisation_records.organisation_id = organisations.organisation_id WHERE users.username = ? AND organisations.organisation_id = ? LIMIT 1`;
		queryData(req, queryString, [username, orgId])
			.then(events => res.json(events))
			.catch(error => res.status(500).send(error.message));
	} else {
		queryString = `SELECT organisations.organisation_id FROM organisation_records INNER JOIN users ON organisation_records.user_id = users.username INNER JOIN organisations ON organisation_records.organisation_id = organisations.organisation_id WHERE users.username = ? LIMIT 1`;
		queryData(req, queryString, [username])
			.then(events => res.json(events))
			.catch(error => res.status(500).send(error.message));
	}
});

// Get user role
router.get('/userRole', function (req, res, next) {
	res.json(req.session.role);
});

// Get username
router.get('/username', function (req, res, next) {
    res.json(req.session.username);
});

// Fetch user settings
router.get('/settings', function (req, res, next) {
	const username = req.session.username; // Assuming username is stored in session
	queryData(req, `SELECT * FROM users WHERE username = ?`, [username])
		.then(user => res.json(user[0])) // Return the first result
		.catch(error => res.status(500).send(error.message));
});
module.exports = router;

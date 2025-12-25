var express = require('express');
var router = express.Router();
const queryData = require('../utils/queryData');
const argon2 = require('argon2');
const send_mail = require('../utils/sendMail');
const multer = require('multer');
const path = require('path');
router.use(express.json());






// Get users
router.get('/', function (req, res, next) {
	let query = 'SELECT * FROM users';
	const { role } = req.query;
	if (role) {
		query += ' WHERE role_id = ?';
		queryData(req, query, [role])
			.then(users => res.json(users))
			.catch(error => res.status(500).send(error.message));
	} else {
		queryData(req, query)
			.then(users => res.json(users))
			.catch(error => res.status(500).send(error.message));
	}
});

// Get specific user
router.get('/:username', function (req, res, next) {
	const username = req.params.username;
	queryData(req, `SELECT * FROM users WHERE username = ?`, [username])
		.then(user => res.json(user[0]))
		.catch(error => res.status(500).send(error.message));
});


// Update user
router.put('/:username', function (req, res, next) {
	const { username } = req.params;
	const { first_name, last_name, email, role_id, password } = req.body;
	const query = `UPDATE users SET first_name = ?, last_name = ?, email = ?, role_id = ?, password = ? WHERE username = ?`;
	queryData(req, query, [first_name, last_name, email, role_id, password, username])
		.then(() => res.status(200).json({ message: 'User updated successfully' }))
		.catch(error => res.status(500).send(error.message));
});



// Create a new user
router.post('/', function (req, res, next) {
	const { username, first_name, last_name, email, password, role_id } = req.body;
	const query = `INSERT INTO users (username, first_name, last_name, email, password, role_id) VALUES (?, ?, ?, ?, ?, ?)`;
	queryData(req, query, [username, first_name, last_name, email, password, role_id])
		.then(() => res.status(200).json({ message: 'User created successfully' }))
		.catch(error => res.status(500).send(error.message));
});

// Delete user
router.post('/:username', function (req, res, next) {
	const username = req.params.username;
	queryData(req, 'DELETE FROM users WHERE username = ?', [username])
		.then(() => res.status(200).json({ message: 'User deleted successfully' }))
		.catch(error => res.status(500).json({ error: error.message }));
});

// Fetch user settings
router.get('/settings', function (req, res, next) {
	const username = req.session.username; // Assuming username is stored in session
	queryData(req, `SELECT * FROM users WHERE username = ?`, [username])
		.then(user => res.json(user[0])) // Return the first result
		.catch(error => res.status(500).send(error.message));
});


module.exports = router;

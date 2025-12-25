var express = require('express');
var router = express.Router();
const argon2 = require('argon2');
const CLIENT_ID = '1066906674096-q45fmispe58qt5eghc34sp41cks8tnbc.apps.googleusercontent.com';
const { OAuth2Client } = require('google-auth-library');
const client = new OAuth2Client(CLIENT_ID);

router.post('/login', function (req, res, next) {
	if ('username' in req.body && 'password' in req.body) {
		req.pool.getConnection(function (cerr, connection) {
			if (cerr) {
				res.status(500).send(cerr);
				return;
			}
			let query = 'SELECT * FROM users WHERE username=?;';
			connection.query(query, [req.body.username], function (querr, rows, field) {
				connection.release();
				if (querr) {
					res.status(500).send(querr);
					return;
				}

				if (rows.length > 0) {
					argon2.verify(rows[0].password, req.body.password)
						.then(match => {
							if (match) {
								let [user_props] = rows;
								delete user_props.password;
								req.session.username = user_props.username;
								req.session.role = user_props.role_id === 1 ? 'user' :
									user_props.role_id === 2 ? 'manager' : 'admin';
								res.json({ 'username': req.session.user, 'role': req.session.role });
							} else {
								res.sendStatus(401);
							}
						})
						.catch(err => res.status(500).send(err));
				} else {
					res.sendStatus(401);
				}
			});
		});
	}
});

router.post('/register', function (req, res, next) {
	if ('username' in req.body && 'password' in req.body && 'firstName' in req.body && 'lastName' in req.body && 'email' in req.body) {
		req.pool.getConnection(function (cerr, connection) {
			if (cerr) {
				res.sendStatus(500);
				return;
			}

			argon2.hash(req.body.password)
				.then(hash => {
					let query = `INSERT INTO users (
						username,
						first_name,
						last_name,
						password,
						email,
						role_id
					  ) VALUES (
						?,
						?,
						?,
						?,
						?,
						1
					  );`;

					connection.query(query, [req.body.username, req.body.firstName, req.body.lastName, hash, req.body.email], function (qerr, rows, fields) {
						connection.release();
						if (qerr) {
							res.status(401).send(qerr);
							return;
						}
						res.json(rows);
					});
				})
				.catch(err => res.sendStatus(500).send(err));
		});
	} else {
		res.sendStatus(401);
	}
});

router.post('/google_login', function (req, res, next) {
	client.verifyIdToken({
		idToken: req.body.credential,
		audience: CLIENT_ID
	}).then(ticket => {
		const payload = ticket.getPayload();
		res.redirect('/');
	}).catch(error => res.sendStatus(500));
});

router.post('/g_login', function (req, res, next) {
	client.verifyIdToken({
		idToken: req.body.credential,
		audience: CLIENT_ID
	}).then(ticket => {
		const payload = ticket.getPayload();

		req.pool.getConnection(function (cerr, connection) {
			if (cerr) {
				res.sendStatus(500);
				return;
			}

			let query = "SELECT * FROM users WHERE email = ?";

			connection.query(query, [payload.email], function (qerr, rows, fields) {
				if (qerr) {
					connection.release();
					res.sendStatus(500);
					return;
				}

				if (rows.length > 0) {
					let user_props = rows[0];
					delete user_props.password;
					req.session.username = user_props.username;
					req.session.role = user_props.role_id === 1 ? 'user' :
						user_props.role_id === 2 ? 'manager' : 'admin';
					connection.release();
					res.json({ 'username': req.session.username, 'role': req.session.role });
				} else {
					argon2.hash(payload.email)
						.then(hash => {
							let params = [payload.given_name, payload.family_name, payload.email, payload.email, hash];
							query = 'INSERT INTO users (first_name, last_name, email, username, password, role_id) VALUES (?, ?, ?, ?, ?, 1)';

							connection.query(query, params, function (err2, results2, fields2) {
								if (err2) {
									connection.release();
									res.status(500).send(err2);
									return;
								}

								query = 'SELECT * FROM users WHERE email = ?';
								connection.query(query, [payload.email], function (err3, rows3, fields3) {
									connection.release();
									if (err3) {
										res.status(500).send(err3);
										return;
									}
									if (rows3.length > 0) {
										let user_props = rows3[0];
										delete user_props.password;
										req.session.username = user_props.username;
										req.session.role = user_props.role_id === 1 ? 'user' :
											user_props.role_id === 2 ? 'manager' : 'admin';
										res.json({ 'username': req.session.username, 'role': req.session.role });
									} else {
										res.sendStatus(500);
									}
								});
							});
						})
						.catch(err => res.status(500).send(err));
				}
			});
		});
	}).catch(error => res.sendStatus(500));
});

module.exports = router;

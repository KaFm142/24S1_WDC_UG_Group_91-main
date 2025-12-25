const authenticate = (req, res, next) => {
	if (req.session.username) {
		next();
	} else {
		res.redirect('/login');
	}
};

const permission = (...roles) => {
	return (req, res, next) => {
		if (req.session && req.session.username && roles.includes(req.session.role)) {
			next();
		} else {
			res.sendStatus(403);
		}
	};
};

module.exports = { authenticate, permission };
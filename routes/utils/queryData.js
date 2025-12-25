function queryData(req, query, params = []) {
	return new Promise((resolve, reject) => {
		if (!req.pool) {
			reject(new Error('Database pool is not available'));
			return;
		}

		req.pool.getConnection(function (cerr, connection) {
			if (cerr) {
				reject(cerr);
				return;
			}

			connection.query(query, params, function (qerr, rows) {
				connection.release();
				if (qerr) {
					reject(qerr);
					return;
				}
				resolve(rows);
			});
		});
	});
}

module.exports = queryData;

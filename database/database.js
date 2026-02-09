const mysql = require("mysql2/promise");

async function createConnection() {
	return (connection = await mysql.createConnection({
		host: "localhost",
		user: "root",
		password: "Haugar11",
		database: "company_database",
	}));
}

module.exports = { createConnection };

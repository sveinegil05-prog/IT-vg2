async function showData(connection) {
	const [results] = await connection.query("SELECT * FROM kunder");
	return results;
}

async function showSpesificUser(connection, email) {
	const [results] = await connection.query("SELECT * FROM login where email = ?", [
		email
	]);
	return results;
}


async function insertUserIntoDatabase(connection, email, password) {
	const [results] = await connection.query("INSERT INTO login (email, password) VALUES (?, ?)", [email, password]);
	return results;
}
async function userLogin(connection, email, password) {
	const [results] = await connection.query("SELECT * FROM login WHERE email = ? and password = ?", [email, password]); 
	if (results.length === 0) {
		return finalresults = false 
	}
	return finalresults = true;
}

module.exports = { showData, showSpesificUser, insertUserIntoDatabase, userLogin};

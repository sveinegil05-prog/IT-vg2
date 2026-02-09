const express = require("express");
const app = express();
const port = 3000;
const path = require("path");
const mysql = require("mysql2/promise");
const bodyParser = require("body-parser");
const bcrypt = require('bcrypt');
const saltRounds = 10;

const { createConnection } = require("./database/database.js");
const { showData, showSpesificUser, insertUserIntoDatabase, userLogin } = require("./database/services.js");

app.set("view engine", "ejs");

// parse application/x-www-form-urlencoded
app.use(bodyParser.urlencoded());

// parse application/json
app.use(bodyParser.json());
app.use(express.static("public"));

app.get("/", async (req, res) => {
	const connection = await createConnection();
	const results = await showData(connection);
	res.render("index", { cars: results });
});

app.get("/signup", (req, res) => {
	res.render("signup");
});

app.post("/signup", async (req, res) => {
	const connection = await createConnection();
	const signupData = req.body;
	const hashedPassword = bcrypt.hashSync(signupData.password, saltRounds);
	await insertUserIntoDatabase(connection, signupData.email, hashedPassword);
	res.redirect("/login");
});
app.get("/login", (req, res) => {
	res.render("login");
});
app.post("/login", async (req, res) => {
	const connection = await createConnection();
	const loginData = req.body;
	const databaseUser = await showSpesificUser(connection, loginData.email)
	if(!bcrypt.compareSync(loginData.password, databaseUser[0].password)) {
		res.redirect("/login")
	};
	res.redirect("/dashboard");
});
app.get ("/dashboard",(req, res)=> {
	res.render("dashboard")
})


/*p.post("/", async (req, res) => {
	const connection = await createConnection();
	const User = req.body.lalala;
	await insertUserIntoDatabase(connection, email, password);
	res.redirect("/");
});*/

app.get("/about", (req, res) => {
	res.render("about");
});

app.get("/bruker", (req, res) => {
	res.render("bruker", { names: ["per", "Ole", "Olesya", "Ådne"], fact: true, req: req.query });
});

app.listen(port, () => {
	console.log(`Example app listening on port ${port}`);
});

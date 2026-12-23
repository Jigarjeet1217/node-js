// lets create standard routing in nodejs that handles multiple standalone applications
const cwd = process.cwd();

const express = require('express');
const path = require('path');
const fs = require('fs');
const session = require('express-session');
const jwt = require('jsonwebtoken')
const dotenv = require('dotenv')

const app = express();

dotenv.config({ path: path.join(cwd, 'env', 'dev.env'), override: true })

// import routes
const userRouter = require('./routers/user.router')
const productRouter = require('./routers/product.router');


const userDbPath = path.join(cwd, 'routing', 'local-database', 'users.json');
try {
	const fileData = fs.readFileSync(userDbPath, 'utf-8');
	userData = fileData.trim() ? JSON.parse(fileData) : [];
} catch (error) {
	console.error('Error reading users.json:', error);
}

// parse incoming object as json
app.use(express.json())

// Configure express sessions - initialize session object then create login logout routes
// app.use(session({
// 	secret: 'my-random-s3cr3t-fvjkbervsjkvbsvdjb',
// 	resave: false,             // Avoids resaving unchanged sessions
// 	saveUninitialized: false,  // Avoids creating empty sessions until data is stored
// 	cookie: {
// 		maxAge: 1000 * 60 * 30, // 30 minutes
// 		httpOnly: true,
// 		secure: false, // Set true when using HTTPS
// 		sameSite: 'lax'
// 	}
// }))

// creating login / logout routes

app.post('/login', (req, res, next) => {

	const { username, password } = req.body;

	// Find user and verify credentials
	const doesUserExist = userData.find(user => user.name === username?.trim() && user.password === password?.trim());

	if (!doesUserExist) {
		return res.status(401).send({
			error: "Invalid Credentials",
			data: null
		});
	}

	const { id, name } = doesUserExist;

	// Regenerate session ID
	// req.session.regenerate((err) => {

	// 	if (err) {
	// 		return res.status(500).send({
	// 			error: 'Error while creating session',
	// 			data: null
	// 		});
	// 	}

	// 	// Store authenticated user in session
	// 	req.session.user = { id, username: name };

	// 	res.status(200).send({
	// 		error: null,
	// 		message: "Session created successfully",
	// 		data: req.session.user
	// 	});

	// });

	// Authentication using tokens
	const jwtPayload = { id, username: name };
	const jwtSecret = process.env.jwt_secret;
	const expiresIn = process.env.jwt_expires_in;
	const token = jwt.sign(jwtPayload, jwtSecret, { expiresIn });

	res.status(200).send({
		error: null,
		message: "Token created successfully",
		data: token
	});


});

app.post('/logout', (req, res, next) => {
	if (!req.session.user) {
		return res.status(401).send({
			error: 'You are not logged in!!!',
			data: null
		})
	}

	req.session.destroy((err) => {
		if (err) {
			return res.status(500).send({
				error: 'Logout failed'
			});
		}

		res.clearCookie('connect.sid');
		res.status(200).send({
			error: null,
			message: 'Logged out successfully'
		});
	});
})


// mount routes
app.use('/users', userRouter)
app.use('/products', productRouter)

app.listen('3000', () => {
	console.log(`Server listening on port 3000`);
})	
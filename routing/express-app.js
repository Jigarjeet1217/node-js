
// lets create standard routing in nodejs that handles multiple standalone applications
const cwd = process.cwd();
const dotenv = require('dotenv')
const path = require('path');
dotenv.config({ path: path.join(cwd, 'env', 'dev.env'), override: true })

const express = require('express');

const fs = require('fs');
const session = require('express-session');
const jwt = require('jsonwebtoken')

const app = express();


// import routes
const userRouter = require('./routers/user.router')
const productRouter = require('./routers/product.router');
const { loginLimiter, refreshLimiter } = require('./rate-limiting/ratelimiter');


const userDbPath = path.join(cwd, 'routing', 'local-database', 'users.json');
const refreshTokenPath = path.join(cwd, 'routing', 'local-database', 'refreshToken.json');
let userData, refreshTokenData;
try {
	const fileData = fs.readFileSync(userDbPath, 'utf-8');
	userData = fileData.trim() ? JSON.parse(fileData) : [];
} catch (error) {
	console.error('Error reading users.json:', error);
}

try {
	const fileData = fs.readFileSync(refreshTokenPath, 'utf-8');
	refreshTokenData = fileData.trim() ? JSON.parse(fileData) : [];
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


// Understanding the concept of access and refresh tokens
// User login with username and password.
// Generate access and refresh tokens after successful login.
// Protect API routes using access token verification.
// Refresh expired access tokens without logging in again.
// Refresh token rotation(old refresh tokens become invalid).
// Logout by revoking the refresh token.
// Store active refresh token hashes in a JSON file.


function createTokens({ id, name }) {
	const payload = {
		id,
		username: name
	}

	const accessToken = jwt.sign(payload, process.env.ACCESS_TOKEN_SECRET, { expiresIn: process.env.ACCESS_TOKEN_EXPIRY });
	const refreshToken = jwt.sign(payload, process.env.REFRESH_TOKEN_SECRET, { expiresIn: process.env.REFRESH_TOKEN_EXPIRY });

	return { accessToken, refreshToken };
}

app.post('/login', loginLimiter, (req, res, next) => {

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
	// const jwtPayload = { id, username: name };
	// const jwtSecret = process.env.ACCESS_TOKEN_SECRET;
	// const expiresIn = process.env.ACCESS_TOKEN_EXPIRY;
	// const token = jwt.sign(jwtPayload, jwtSecret, { expiresIn });

	const { accessToken, refreshToken } = createTokens({ id, name });

	refreshTokenData.push({ id, token: refreshToken });
	fs.writeFileSync(refreshTokenPath, JSON.stringify(refreshTokenData));

	res.status(200).send({
		error: null,
		message: "Login successfull!!",
		accessToken,
		refreshToken
	});


});


app.post('/refresh', refreshLimiter, (req, res) => {
	const { refreshtoken } = req.body;

	if (!refreshtoken) {
		return res.status(401).send({
			error: 'Refresh token missing',
			data: null
		});
	}

	jwt.verify(refreshtoken, process.env.REFRESH_TOKEN_SECRET, (err, decoded) => {

		if (err) {
			return res.status(401).send({
				error: 'Invalid or expired refresh token',
				data: null
			});
		}

		// Get all saved refresh tokens
		const td = fs.readFileSync(refreshTokenPath, 'utf-8');
		const allRefreshTokens = JSON.parse(td || '[]');

		// Find the refresh token
		const tokenIndex = allRefreshTokens.findIndex(
			t => t.id === decoded.id && t.token === refreshtoken
		);

		if (tokenIndex === -1) {
			return res.status(403).send({
				error: 'Refresh token revoked or already used',
				data: null
			});
		}

		// Check whether user exists
		const user = userData.find(user => user.id === decoded.id);

		if (!user) {
			allRefreshTokens.splice(tokenIndex, 1);

			fs.writeFileSync(refreshTokenPath, JSON.stringify(allRefreshTokens, null, 2));

			return res.status(403).send({
				error: 'User no longer exists',
				data: null
			});
		}

		// Generate new token pair
		const newTokens = createTokens(user);

		// Remove old refresh token
		allRefreshTokens.splice(tokenIndex, 1);

		// Store new refresh token
		allRefreshTokens.push({ id: user.id, token: newTokens.refreshToken });

		fs.writeFileSync(refreshTokenPath, JSON.stringify(allRefreshTokens, null, 2));

		return res.status(200).json({
			message: 'Tokens refreshed successfully',
			accessToken: newTokens.accessToken,
			refreshToken: newTokens.refreshToken
		});
	});
});


app.post('/logout', (req, res, next) => {
	// if (!req.session.user) {
	// 	return res.status(401).send({
	// 		error: 'You are not logged in!!!',
	// 		data: null
	// 	})
	// }

	// req.session.destroy((err) => {
	// 	if (err) {
	// 		return res.status(500).send({
	// 			error: 'Logout failed'
	// 		});
	// 	}

	// 	res.clearCookie('connect.sid');
	// 	res.status(200).send({
	// 		error: null,
	// 		message: 'Logged out successfully'
	// 	});
	// });

	const { refreshtoken } = req.body;
	if (!refreshtoken) {
		return res.status(400).json({
			message: 'Refresh token missing'
		});
	}

	// Get all saved refresh tokens
	const td = fs.readFileSync(refreshTokenPath, 'utf-8');
	const allRefreshTokens = JSON.parse(td || '[]');
	const updatedTokens = allRefreshTokens.filter(t => t.token !== refreshtoken);
	fs.writeFileSync(refreshTokenPath, JSON.stringify(updatedTokens, null, 2));

	res.json({ message: 'Logged out successfully' });
})


// mount routes
app.use('/users', userRouter)
app.use('/products', productRouter)

app.listen('3000', () => {
	console.log(`Server listening on port 3000`);
})	
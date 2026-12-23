const fs = require('fs');
const path = require('path');
const uuid = require('uuid')
const jwt = require('jsonwebtoken')
// const dotenv = require('dotenv')

// dotenv.config({ path: path.join(process.cwd(), 'env', 'dev.env'), override: true })

const userDbPath = path.join(process.cwd(), 'routing', 'local-database', 'users.json');

const express = require('express');

let userData = [];
try {
	const fileData = fs.readFileSync(userDbPath, 'utf-8');
	userData = fileData.trim() ? JSON.parse(fileData) : [];
} catch (error) {
	console.error('Error reading users.json:', error);
}

const router = express.Router();

// add middleware to validate json input before saving
const preValidateUser = (req, res, next) => {
	const { name, age, profile, marital_status, sex } = req.body
	// just basic validation not hard end tested
	if (!name || !age) {
		return res.status(400).send({ error: "User name and age are required!!!", data: null });
	}

	if (age && isNaN(age)) {
		return res.status(400).send({ error: "Age is not a valid integer", data: null });
	}

	next();
}

// middleware for auth 
const isAuthenticated = (req, res, next) => {
	if (!req.session?.user) {
		return res.status(401).send({
			error: "Please login first",
			data: null
		})
	}
	next()
}

const authenticateToken = (req, res, next) => {

	console.log(req.headers.authorization)
	let bearerToken = req.headers.authorization;

	if (!bearerToken) {
		return res.status(401).send({
			error: 'Authorization token is required',
			data: null
		})
	};

	const authToken = bearerToken.split(' ')[1];

	if (!authToken) {
		return res.status(401).send({
			error: 'Invalid Authorization token',
			data: null
		})
	}

	jwt.verify(authToken, process.env.jwt_secret, (err, decoded) => {
		if (err) {
			return res.status(401).send({
				error: "Invalid or expired token",
				data: null
			})
		}

		const { id, username } = decoded;

		// check if user exists 
		const doesUserExist = userData.find(user => user.id === id && user.name === username);

		if (!doesUserExist) {
			return res.status(401).send({
				error: 'User doesnot exists',
				data: null
			})
		}

		req.user = {
			id: doesUserExist.id,
			name: doesUserExist.name
		}
		next();
	})
}

router.get('/', authenticateToken, (req, res, next) => {
	console.log(req.headers)
	res.send({ error: null, data: userData })
});

router.get('/:userId', authenticateToken, (req, res, next) => {
	const { userId } = req.params;
	// filter user that matches the paramID
	const foundData = userData.find(user => user.id === userId);

	if (!foundData) {
		res.send({
			error: 'Data not found',
			data: null
		})
	} else {
		res.send({
			error: null,
			data: foundData
		})
	}

});

router.post('/', preValidateUser, (req, res, next) => {

	const { body } = req;

	// insert into local db
	const userInsertData = { id: uuid.v4(), ...body };
	userData.push(userInsertData);

	try {
		fs.writeFileSync(userDbPath, JSON.stringify(userData));

		res.send({
			message: "User created successfully",
			error: null,
			data: userInsertData
		})
	} catch (error) {
		res.send({ error, data: null })
	}
});

router.use(authenticateToken);

router.patch('/:userId', preValidateUser, (req, res, next) => {
	const { userId } = req.params;

	// check is user exists
	const foundData = userData.find(user => user.id === userId);

	//check index of existing user
	const index = userData.findIndex(user => user.id === userId);

	if (!foundData || index < 0) {
		return res.send({
			error: 'Data not found',
			data: null
		})
	}

	const updateObj = {
		...userData[index],
		...req.body,
		id: userId
	};


	const updatedData = [...userData];
	updatedData[index] = updateObj;

	fs.writeFileSync(userDbPath, JSON.stringify(updatedData));

	res.send({
		message: "User created successfully",
		error: null,
		data: updateObj
	})

});

router.delete('/:userId', authenticateToken, (req, res, next) => {
	const { userId } = req.params;

	// check is user exists
	const foundData = userData.find(user => user.id === userId);

	if (!foundData) {
		return res.send({
			error: 'Data not found',
			data: null
		})
	}

	userData = userData.filter(user => user.id !== userId);

	fs.writeFileSync(userDbPath, JSON.stringify(userData));

	res.send({
		message: "User deleted successfully!!!",
		error: null,
	})
});

module.exports = router;
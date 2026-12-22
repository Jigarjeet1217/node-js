const express = require('express');

const router = express.Router();

router.get('/', (req, res, next) => {
	// 
});

router.get('/:productId', (req, res, next) => {
	// 
});

router.post('/', (req, res, next) => {
	// create new user
});

router.patch('/:productId', (req, res, next) => {
	// update user based on user id
});

router.delete('/:productId', (req, res, next) => {
	// deletes user by id
});

module.exports = router;
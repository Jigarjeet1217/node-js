const { rateLimit: rateLimiter } = require('express-rate-limit');

const loginLimiter = rateLimiter({
	windowMs: Number(process.env.login_windowms_limit),
	limit: process.env.login_limit_size,
	message: {
		error: 'Too many login attempts. Please try again later.',
		data: null
	},
	standardHeaders: 'draft-8',
	legacyHeaders: false
})

module.exports = { loginLimiter }
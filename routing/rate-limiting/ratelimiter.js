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


const refreshLimiter = rateLimiter({
	windowMs: Number(process.env.refresh_windowms_limit),
	limit: process.env.refresh_limit_size,
	message: {
		error: 'Too many refresh attempts. Please try again later.',
		data: null
	},
	standardHeaders: 'draft-8',
	legacyHeaders: false
})

const generalApiLimiter = rateLimiter({
	windowMs: Number(process.env.general_windowms_limit),
	limit: process.env.general_limit_size,
	message: {
		error: 'Too many API requests. Please try again later.',
		data: null
	},
	standardHeaders: 'draft-8',
	legacyHeaders: false
})

module.exports = { loginLimiter, refreshLimiter, generalApiLimiter }
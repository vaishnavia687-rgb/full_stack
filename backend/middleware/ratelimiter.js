
const rateLimit = require('express-rate-limit');

const ailimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    limit: 5,            // Maximum 5 requests

    message: {
        success: false,
        message: "Too many requests. Please try again later."
    },

    standardHeaders: 'draft-8',
    legacyHeaders: false
});

module.exports = ailimiter;

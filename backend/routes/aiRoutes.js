const express = require('express');
const router = express.Router();
const ailimiter=require('../middleware/ratelimiter')
const { askAi } = require('../controllers/aiController');

router.post('/ask', ailimiter,askAi);

module.exports = router
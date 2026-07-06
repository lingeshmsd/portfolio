const express = require('express');
const requireApiKey = require('../middleware/apiKey');
const { createMessage, getAllMessages } = require('../controllers/contact.controller');

const router = express.Router();

router.post('/', createMessage);
router.get('/', requireApiKey, getAllMessages); // owner-only inbox view

module.exports = router;

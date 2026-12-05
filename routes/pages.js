const express = require('express');
const { homePage, aboutPage } = require('../views/templates');

const router = express.Router();

router.get('/', (req, res) => res.send(homePage()));
router.get('/about', (req, res) => res.send(aboutPage()));

// Health check used by the hosting platform
router.get('/health', (req, res) => res.json({ status: 'ok', uptime: process.uptime() }));

// Deliberately throws an error to demonstrate the error handler
router.get('/error-demo', () => {
  throw new Error('Demonstration error');
});

module.exports = router;

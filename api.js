const express = require('express');
const store = require('../data/store');

const router = express.Router();

// JSON response. Only non-personal fields are exposed.
const publicView = ({ id, name, course }) => ({ id, name, course });

router.get('/students', (req, res) => {
  const { course } = req.query; // optional filter: ?course=Cloud%20Computing
  const list = course ? store.all().filter((s) => s.course === course) : store.all();
  res.json({ count: list.length, students: list.map(publicView) });
});

module.exports = router;

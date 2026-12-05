const express = require('express');
const store = require('../data/store');
const { COURSES, validateRegistration } = require('../middleware/validate');
const { registerPage, studentsPage, studentPage, messagePage } = require('../views/templates');

const router = express.Router();

router.get('/register', (req, res) => res.send(registerPage(COURSES)));

router.post('/register', validateRegistration, (req, res) => {
  const { values, errors } = req.validation;

  if (!errors.email && store.findByEmail(values.email)) {
    errors.email = 'This email is already registered.';
  }
  if (Object.keys(errors).length) {
    return res.status(400).send(registerPage(COURSES, values, errors));
  }

  const { terms, ...data } = values;
  const student = store.add(data);
  // Post/Redirect/Get: prevents resubmission when the page is refreshed
  res.redirect(303, `/students/${student.id}?new=1`);
});

router.get('/students', (req, res) => res.send(studentsPage(store.all())));

// Route parameter (:id) and query string (?new=1)
router.get('/students/:id', (req, res) => {
  const student = store.findById(Number(req.params.id));
  if (!student) {
    return res.status(404).send(messagePage('404 - Not Found', 'No student exists with that ID.'));
  }
  res.send(studentPage(student, req.query.new === '1'));
});

module.exports = router;

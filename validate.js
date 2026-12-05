// Server-side validation for the registration form
const COURSES = [
  'Web Development',
  'Data Structures',
  'Database Management',
  'Cloud Computing'
];

const clean = (value) => (typeof value === 'string' ? value.trim() : '');

function validateStudent(body = {}) {
  const values = {
    name: clean(body.name),
    email: clean(body.email).toLowerCase(),
    phone: clean(body.phone),
    age: clean(body.age),
    course: clean(body.course),
    terms: body.terms === 'on'
  };
  const errors = {};

  if (!/^[A-Za-z][A-Za-z .'-]{1,49}$/.test(values.name)) {
    errors.name = 'Name must be 2-50 characters and contain letters only.';
  }
  if (values.email.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email)) {
    errors.email = 'Enter a valid email address.';
  }
  if (!/^[6-9]\d{9}$/.test(values.phone)) {
    errors.phone = 'Enter a 10-digit mobile number starting with 6, 7, 8 or 9.';
  }
  const age = Number(values.age);
  if (!/^\d+$/.test(values.age) || age < 16 || age > 60) {
    errors.age = 'Age must be a whole number from 16 to 60.';
  }
  if (!COURSES.includes(values.course)) {
    errors.course = 'Select a course from the list.';
  }
  if (!values.terms) {
    errors.terms = 'You must confirm that the details are correct.';
  }

  return { values, errors };
}

// Route-level middleware: attaches the result to the request object
function validateRegistration(req, res, next) {
  req.validation = validateStudent(req.body);
  next();
}

module.exports = { COURSES, validateStudent, validateRegistration };

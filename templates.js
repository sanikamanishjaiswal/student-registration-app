// Server-side HTML rendering using template literals

// Escapes user input to prevent Cross-Site Scripting (XSS)
const escapeHtml = (value = '') =>
  String(value).replace(/[&<>"']/g, (c) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]
  );

const layout = (title, content) => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${escapeHtml(title)}</title>
  <link rel="stylesheet" href="/css/style.css">
</head>
<body>
  <nav>
    <a href="/">Home</a>
    <a href="/register">Register</a>
    <a href="/students">Students</a>
    <a href="/about">About</a>
  </nav>
  <main>
    <h1>${escapeHtml(title)}</h1>
    ${content}
  </main>
  <footer>Student Course Registration Portal | Node.js + Express.js</footer>
</body>
</html>`;

const homePage = () =>
  layout('Student Course Registration', `
    <p>Register for a course online. All details are validated on the server.</p>
    <p><a class="button" href="/register">Register now</a></p>`);

const aboutPage = () =>
  layout('About', `
    <p>This application demonstrates Express routing, middleware, form processing,
    server-side validation, static file serving and error handling.</p>`);

function registerPage(courses, values = {}, errors = {}) {
  const error = (field) => (errors[field] ? `<small class="error">${escapeHtml(errors[field])}</small>` : '');
  const input = (field, label, type = 'text') => `
      <label for="${field}">${label}</label>
      <input id="${field}" name="${field}" type="${type}" value="${escapeHtml(values[field])}">
      ${error(field)}`;
  const options = courses
    .map((c) => `<option value="${escapeHtml(c)}"${values.course === c ? ' selected' : ''}>${escapeHtml(c)}</option>`)
    .join('');

  // novalidate switches off browser checks so server-side validation is visible
  return layout('Register', `
    ${Object.keys(errors).length ? '<p class="alert">Please correct the errors below.</p>' : ''}
    <form method="POST" action="/register" novalidate>
      ${input('name', 'Full name')}
      ${input('email', 'Email', 'email')}
      ${input('phone', 'Mobile number', 'tel')}
      ${input('age', 'Age', 'number')}
      <label for="course">Course</label>
      <select id="course" name="course"><option value="">-- Select --</option>${options}</select>
      ${error('course')}
      <label class="check"><input type="checkbox" name="terms"${values.terms ? ' checked' : ''}> I confirm the details are correct</label>
      ${error('terms')}
      <button type="submit">Submit</button>
    </form>`);
}

function studentsPage(students) {
  if (!students.length) {
    return layout('Registered Students', '<p>No students registered yet.</p>');
  }
  const rows = students
    .map((s) => `<tr><td>${s.id}</td><td><a href="/students/${s.id}">${escapeHtml(s.name)}</a></td><td>${escapeHtml(s.course)}</td></tr>`)
    .join('');
  return layout('Registered Students', `
    <table><tr><th>ID</th><th>Name</th><th>Course</th></tr>${rows}</table>`);
}

const studentPage = (s, isNew) =>
  layout('Student Details', `
    ${isNew ? '<p class="success">Registration successful!</p>' : ''}
    <ul>
      <li><b>ID:</b> ${s.id}</li>
      <li><b>Name:</b> ${escapeHtml(s.name)}</li>
      <li><b>Email:</b> ${escapeHtml(s.email)}</li>
      <li><b>Phone:</b> ${escapeHtml(s.phone)}</li>
      <li><b>Age:</b> ${escapeHtml(s.age)}</li>
      <li><b>Course:</b> ${escapeHtml(s.course)}</li>
    </ul>`);

const messagePage = (title, message) =>
  layout(title, `<p>${escapeHtml(message)}</p><p><a href="/">Back to home</a></p>`);

module.exports = { escapeHtml, homePage, aboutPage, registerPage, studentsPage, studentPage, messagePage };

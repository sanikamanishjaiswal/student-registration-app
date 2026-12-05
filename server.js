const path = require('path');
const express = require('express');

const logger = require('./middleware/logger');
const securityHeaders = require('./middleware/securityHeaders');
const { notFound, errorHandler } = require('./middleware/errorHandler');
const pageRoutes = require('./routes/pages');
const studentRoutes = require('./routes/students');
const apiRoutes = require('./routes/api');

const app = express();
// Cloud platforms such as Render provide the port through an environment variable
const PORT = process.env.PORT || 3000;

app.disable('x-powered-by');

// 1. Application-level (custom) middleware: runs on every request
app.use(logger);
app.use(securityHeaders);

// 2. Static file serving (CSS and other files in /public)
app.use(express.static(path.join(__dirname, 'public')));

// 3. Built-in body parsers: HTML form data and JSON
app.use(express.urlencoded({ extended: false, limit: '10kb' }));
app.use(express.json({ limit: '10kb' }));

// 4. Routes
app.use('/', pageRoutes);
app.use('/', studentRoutes);
app.use('/api', apiRoutes);

// 5. 404 and error handling (must be registered last)
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`Server running on http://localhost:${PORT}`);
});

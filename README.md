# Student Course Registration Portal

A server-side web application built with Node.js and Express.js.

## Run locally
    npm install
    npm start        # open http://localhost:3000
    npm test         # validation tests

## Routes
| Method | URL | Purpose |
|---|---|---|
| GET | / | Home page |
| GET | /about | About page |
| GET | /register | Registration form |
| POST | /register | Validate and save the form |
| GET | /students | List of students |
| GET | /students/:id | One student's details |
| GET | /api/students?course= | JSON list with optional filter |
| GET | /health | Health check |
| GET | /error-demo | Demonstrates the 500 error handler |

## Structure
    server.js       app setup and middleware order
    routes/         page, student and API routers
    middleware/     logger, security headers, validation, error handling
    views/          server-side HTML templates
    public/         static files (CSS)
    data/           in-memory store
    test/           tests

## Deploy on Render
1. Push this folder to a GitHub repository (package.json at the root).
2. On render.com choose New > Web Service and connect the repository.
3. Language: Node. Build command: `npm install`. Start command: `npm start`.
4. Choose the Free instance type and create the service.
5. Open the onrender.com URL shown on the dashboard.

Data is held in memory, so it is cleared on every restart or redeploy.

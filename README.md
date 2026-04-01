# University Course Management System

A frontend web application built with React and Vite for managing university courses. The system allows a supervisor to log in, view courses, search courses, and perform course management tasks through a clean dashboard interface.

## Features

- Supervisor login page
- Course search and listing
- Create, update, and delete course records
- Course details view
- Form validation and error handling
- Responsive user interface

## Tech Stack

- React 18
- Vite 4
- Axios
- React Context API
- CSS

## Getting Started

1. Install dependencies

```bash
npm install
```

2. Start the development server

```bash
npm run dev
```

3. Build the project

```bash
npm run build
```

The app runs on `http://localhost:3000` by default.

## Test Login

Use the following credentials in the login form:

- Email: `admin@example.com`
- Password: `adminpassword123`

## API Configuration

If you are using your own backend, update the API URL in `src/services/api.js`.

```js
const API_BASE_URL = 'http://localhost:3001/api'
```

If no backend is available, the project can still work with the built-in demo fallback in the frontend.

## Project Structure

```text
universitycoursemanagement/
|-- index.html
|-- package.json
|-- package-lock.json
|-- vite.config.js
|-- README.md
`-- src/
    |-- App.jsx
    |-- main.jsx
    |-- components/
    |-- context/
    |-- pages/
    |-- services/
    `-- styles/
```

## Required API Endpoints

- `POST /api/auth/login`
- `GET /api/courses`
- `GET /api/courses/:id`
- `POST /api/courses`
- `PUT /api/courses/:id`
- `DELETE /api/courses/:id`

## Notes

- `node_modules/` and `dist/` are generated folders and should not be submitted.
- This project is intended for educational use.

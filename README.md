# University Course Management System

A React and Vite frontend for supervisor login and course management. The app supports authentication, course search, and full CRUD operations against a backend API.

## Features

- Supervisor login with stored session state
- View, search, create, update, and delete courses
- Form validation and loading/error feedback
- Responsive dashboard layout

## Tech Stack

- React 18
- Vite 4
- Axios
- React Context API
- CSS

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

The app runs on `http://localhost:3000` by default.

## Project Structure

```text
universitycoursemanagement/
├── index.html
├── src/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── services/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── package.json
├── vite.config.js
└── README.md
```

## API Configuration

Update the base URL in `src/services/api.js` if your backend runs on a different address:

```js
const API_BASE_URL = 'http://localhost:3001/api'
```

## Test Credentials

- Email: `admin@example.com`
- Password: `adminpassword123`

## Required API Endpoints

- `POST /api/auth/login`
- `GET /api/courses`
- `GET /api/courses/:id`
- `POST /api/courses`
- `PUT /api/courses/:id`
- `DELETE /api/courses/:id`

## Notes

- `node_modules/` and `dist/` are generated folders and should not be submitted.
- The project is intended for educational use.

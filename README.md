# EduSphere

EduSphere is a responsive web-based Academic Management System for managing academic operations in one secure workspace. It provides focused dashboards for administrators, teachers, and students, with role-based access to records, attendance, grades, reports, and profile data.

## Features

- JWT-based authentication, bcrypt password hashing, protected routes, and role authorization
- Administrator tools for student, teacher, attendance, grade, and user oversight
- Teacher workflows for recording attendance and managing grades
- Student portal for profile, attendance history, academic results, and dashboard metrics
- Attendance status tracking and automatic attendance percentage
- Grade calculation with percentage and letter grade (A+ through F)
- Searchable student and teacher records, filters supported by the REST API
- PDF attendance and academic report exports
- Seeded demonstration data: 1 administrator, 3 teachers, 20 students, attendance, and grades
- Responsive dark-blue academic interface for desktop, tablet, and mobile

## Technology Stack

| Layer | Technology |
| --- | --- |
| Client | HTML5, CSS3, Vanilla JavaScript |
| Server | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Security | JSON Web Tokens, bcryptjs |
| Reports | PDFKit |
| Deployment | Vercel |

## Folder Structure

```text
EduSphere/
├── api/index.js                 # Vercel serverless entry point
├── client/
│   ├── index.html
│   └── assets/{css,js}/
├── server/
│   ├── config/                  # Database connection
│   ├── controllers/             # Request handlers
│   ├── middleware/              # Auth and error handling
│   ├── models/                  # Mongoose collections
│   ├── routes/                  # REST API routes
│   ├── tests/                   # API smoke tests
│   ├── utils/seed.js            # Demo data seeder
│   ├── app.js
│   └── server.js
├── .env.example
└── vercel.json
```

## Installation

```bash
git clone https://github.com/shakirasultana200-rgb/EduSphere.git
cd EduSphere
npm install
copy .env.example .env
```

Set `MONGODB_URI` and `JWT_SECRET` in `.env` before running the application.

## Running Locally

```bash
npm run seed
npm run dev
```

Open `http://localhost:5000`.

## Environment Variables

| Variable | Description |
| --- | --- |
| `PORT` | Local server port (default: 5000) |
| `NODE_ENV` | Runtime environment |
| `MONGODB_URI` | MongoDB Atlas connection URI |
| `JWT_SECRET` | Long, private signing secret |
| `JWT_EXPIRES_IN` | Token lifetime, e.g. `7d` |

## API Endpoints

| Method | Endpoint | Access | Purpose |
| --- | --- | --- | --- |
| POST | `/api/auth/login` | Public | Sign in |
| GET/PATCH | `/api/auth/me`, `/api/auth/profile` | Signed in | Account details/profile |
| GET | `/api/dashboard` | Signed in | Role-specific metrics |
| CRUD | `/api/students`, `/api/teachers` | Admin | Manage academic profiles |
| CRUD | `/api/attendance`, `/api/grades` | Admin, Teacher | Manage academic records |
| GET | `/api/my/attendance`, `/api/my/grades` | Student | Personal academic records |
| GET | `/api/reports/attendance/pdf`, `/api/reports/grades/pdf` | Admin | Export PDFs |
| GET | `/api/health` | Public | Connection health |

## Database Structure

The MongoDB database uses `users`, `students`, `teachers`, `attendances`, and `grades` collections. User records own credentials and roles; student and teacher collections extend a user profile. Attendance connects a student, teacher, subject, date, and status. Grades connect a student, teacher, subject, assessment, marks, total marks, calculated percentage, and letter grade.

## Authentication

Login returns a signed JWT. Send it on protected requests with `Authorization: Bearer <token>`. Passwords are hashed before storage; passwords and secrets are never included in client-side source or committed environment files.

## Deployment

Vercel uses `api/index.js` as its serverless Express entry point. Add `MONGODB_URI`, `JWT_SECRET`, and `JWT_EXPIRES_IN` to Vercel project environment variables, then deploy:

```bash
npx vercel --prod
```

## Screenshots

_Add dashboard, attendance, grades, and mobile screenshots here after deployment._

## Future Improvements

Parent portal, email/SMS notifications, spreadsheet export, online fees, learning-management integration, and a mobile app.

## Contributors

- [Shakira Sultana](https://github.com/shakirasultana200-rgb)

## License

This project is licensed under the MIT License.

# Health Corner (MERN-style Healthcare App Starter)

A starter healthcare application with role-based portals for **patients**, **doctors**, and **admins**.

> Current codebase includes a React frontend and an Express backend. The backend currently uses MySQL in this repo; if you want strict MERN, you can swap the data layer to MongoDB while keeping the same module boundaries.

## What you get

- Role-based authentication flow (patient/doctor/admin).
- Dashboard routes for each role.
- Appointment and profile pages scaffolded in frontend.
- API scaffolding for auth, patient, doctor, admin, and appointments.
- Ready SQL schema + sample data for local development.

## Project structure

```text
health_corner/
├── frontend/                     # React + Vite app
│   ├── src/
│   │   ├── pages/               # Role-based pages
│   │   ├── components/          # Reusable UI/form/common components
│   │   ├── store/               # Redux slices + store config
│   │   ├── services/            # API client + auth service
│   │   └── context/hooks/utils
│   └── .env.example
├── backend/                      # Express API
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── config/
│   └── .env.example
└── database/
    └── schema.sql               # Database schema + seed data
```

## Quick start

### 1) Database

Use MySQL and run:

```sql
SOURCE database/schema.sql;
```

### 2) Backend setup

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Backend runs on `http://localhost:5000` (default).

### 3) Frontend setup

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Frontend runs on `http://localhost:5173` (default).

## Environment variables

### backend/.env

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=healthcare_db
DB_PORT=3306
JWT_SECRET=super_secret_change_me
JWT_EXPIRES_IN=7d
```

### frontend/.env

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

## Demo credentials

- **Admin**: `admin@hospital.com` / `admin123`
- **Doctor**: `doctor1@hospital.com` / `doctor123`
- **Patient**: `patient1@email.com` / `patient123`

## Suggested next steps to make it production-ready

1. Replace demo token generation with proper JWT + refresh token flow.
2. Hash and verify passwords with bcrypt everywhere.
3. Add robust input validation (Joi/Zod/express-validator).
4. Add audit logging for sensitive operations.
5. Add appointment conflict checks + timezone-safe scheduling.
6. Add EHR access controls and compliance guardrails (HIPAA/GDPR by region).

---

If you want, the next step can be a **strict MERN migration plan** (Mongoose schemas + repository layer + migration script from MySQL). 

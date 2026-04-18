# 💼 Job Portal

A full-stack job application platform built with **Django REST Framework** and **React + Vite**.

## Tech Stack

- **Frontend:** React 19, React Router DOM, Tailwind CSS v4, Vite
- **Backend:** Django 5.2, Django REST Framework
- **Database:** PostgreSQL
- **Other:** django-cors-headers, python-dotenv

## Features

- User registration & login (email or username)
- Browse and apply for jobs
- Track your application status
- **Superuser only:** Post jobs & manage applicant statuses (Applied → Shortlisted → Hired/Rejected)

## Project Structure

```
job-portal/
├── backend/
│   ├── backend/        # Django settings & config
│   ├── backendapp/     # Models, views, serializers, URLs
│   ├── .env            # Environment variables (not committed)
│   └── manage.py
└── frontend/
    └── src/            # React pages & components
```

## Setup

### Backend
```bash
cd backend
python -m venv .venv && .venv\Scripts\activate
pip install django djangorestframework django-cors-headers psycopg2-binary python-dotenv
```

Create `backend/.env`:
```env
SECRET_KEY=your-secret-key
DB_NAME=your_db
DB_USER=your_user
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
```

```bash
python manage.py migrate
python manage.py runserver
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## API Endpoints

| Method | Endpoint | Description | Access |
|--------|----------|-------------|--------|
| POST | `/api/register/` | Register user | Public |
| POST | `/api/login/` | Login | Public |
| GET | `/api/jobs/` | List jobs | Public |
| POST | `/api/jobs/` | Post a job | Superuser |
| POST | `/api/apply/` | Apply to job | User |
| GET | `/api/my-applications/<user_id>/` | My applications | User |
| PATCH | `/api/applications/<app_id>/status/` | Update status | Superuser |

> ⚠️ Never commit your `.env` file to version control.

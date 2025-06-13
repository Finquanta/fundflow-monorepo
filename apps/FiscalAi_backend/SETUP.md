# FiscalAi Backend Setup Guide

## Prerequisites
- Python 3.10+
- Node.js 18+
- Git

## Setup Steps

### 1. Backend Setup (Django)

1. Navigate to the backend directory:
```bash
cd apps/FiscalAi_backend
```

2. Create and activate virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Create `.env` file with these variables:
```env
SECRET_KEY=your-secret-key-here-change-this-in-production
DEBUG=True
DJANGO_SETTINGS_MODULE=fiscalai.settings.local
```

5. Run migrations:
```bash
python manage.py migrate
```

6. Create superuser (optional):
```bash
python manage.py createsuperuser
```

7. Start the Django server:
```bash
python manage.py runserver
```

The Django backend will be available at: http://localhost:8000

### 2. Frontend Setup (Next.js)

1. Navigate to the web directory:
```bash
cd apps/web
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The Next.js frontend will be available at: http://localhost:3000

## API Endpoints

### Authentication
- `POST /api/v1/auth/token/` - Login (get JWT tokens)
- `POST /api/v1/auth/token/refresh/` - Refresh JWT token
- `POST /api/v1/auth/token/verify/` - Verify JWT token

### Core Features
- `POST /api/v1/core/request-email-verification/` - Request email verification code
- `POST /api/v1/core/register/` - Register user with verification code
- `GET /api/v1/core/hello/` - Test authenticated endpoint

### Documentation
- Swagger UI: http://localhost:8000/swagger/
- ReDoc: http://localhost:8000/redoc/

## Flow

1. **Email Verification**: User enters email → receives verification code
2. **Registration**: User provides verification code + user details → account created
3. **Login**: User provides email/password → receives JWT tokens
4. **Authenticated Requests**: Use JWT tokens for protected endpoints

## Notes

- The Next.js frontend automatically proxies API requests to the Django backend via `next.config.mjs` rewrites
- CORS is configured to allow localhost:3000 (Next.js) to communicate with localhost:8000 (Django)
- For development, SQLite is used by default (no additional database setup required)
- Verification codes are currently logged to the console (check Django server logs) 
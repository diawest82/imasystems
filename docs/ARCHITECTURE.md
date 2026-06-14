# System Architecture

## Overview

IMA Systems is a full-stack application with:
- **Frontend**: Next.js 16 (React 18) on Vercel
- **Backend**: FastAPI + SQLAlchemy on AWS Amplify
- **Database**: SQLite (dev) / PostgreSQL (production)
- **Auth**: JWT-based with secure password hashing

```
┌─────────────────────────────────────────────────────────┐
│                    Client Browser                        │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  ┌──────────────────────────────────────────────────┐   │
│  │           Next.js Frontend (React)               │   │
│  │  - Components in /components                     │   │
│  │  - Pages in /app                                 │   │
│  │  - Hooks in /hooks (useAuth, useFetch)           │   │
│  │  - Styles in /styles                             │   │
│  └──────────────────────────────────────────────────┘   │
│                          ↓ HTTP/HTTPS                    │
└─────────────────────────────────────────────────────────┘
                          ↓ (Vercel CDN)
┌─────────────────────────────────────────────────────────┐
│                 FastAPI Backend                          │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  ┌──────────────────────────────────────────────────┐   │
│  │           API v1 (Versioned Routes)              │   │
│  │  /api/v1/auth     - Authentication              │   │
│  │  /api/v1/patents  - Patent management           │   │
│  │  /api/v1/config   - Configuration               │   │
│  │  /hub             - Hub operations (legacy)      │   │
│  └──────────────────────────────────────────────────┘   │
│                          ↓                                │
│  ┌──────────────────────────────────────────────────┐   │
│  │        Middleware & Security                      │   │
│  │  - CORS (configurable origins)                   │   │
│  │  - TrustedHost (domain validation)                │   │
│  │  - JWT Authentication                            │   │
│  │  - Error Handling                                 │   │
│  └──────────────────────────────────────────────────┘   │
│                          ↓                                │
│  ┌──────────────────────────────────────────────────┐   │
│  │          SQLAlchemy ORM + Models                  │   │
│  │  - AdminUser                                      │   │
│  │  - Patent                                         │   │
│  │  - SiteConfig                                     │   │
│  │  - (Expandable as needed)                         │   │
│  └──────────────────────────────────────────────────┘   │
│                          ↓                                │
│  ┌──────────────────────────────────────────────────┐   │
│  │        SQLite / PostgreSQL Database               │   │
│  │  - User credentials                              │   │
│  │  - Patent data                                    │   │
│  │  - Configuration                                 │   │
│  └──────────────────────────────────────────────────┘   │
│                                                           │
└─────────────────────────────────────────────────────────┘
                (AWS Amplify)
```

## Directory Structure

```
imasystems/
├── backend/                    # FastAPI backend
│   ├── app/
│   │   ├── api/               # API routes (v1+)
│   │   │   └── v1/
│   │   │       └── endpoints/  # Auth, patents, config
│   │   ├── core/              # Configuration & utilities
│   │   │   ├── config.py      # Environment settings
│   │   │   ├── exceptions.py  # Custom exceptions
│   │   │   ├── logging.py     # Logging setup
│   │   │   └── database.py    # DB connection
│   │   ├── models/            # SQLAlchemy models
│   │   ├── schemas.py         # Pydantic schemas
│   │   ├── security.py        # JWT & password utils
│   │   └── hub.py             # Hub operations
│   ├── tests/                 # Pytest test suite
│   │   ├── test_auth.py
│   │   └── test_patents.py
│   ├── main.py                # App entry point
│   ├── requirements.txt        # Python dependencies
│   ├── conftest.py            # Pytest configuration
│   └── .env                   # Local environment vars
│
├── website/                    # Next.js frontend
│   ├── app/                   # Next.js app router
│   │   ├── page.js            # Home page
│   │   ├── about/
│   │   ├── admin/
│   │   ├── hub/
│   │   └── layout.js          # Root layout
│   ├── components/            # React components
│   │   ├── common/            # Button, Card, Modal
│   │   ├── layout/            # Header, Footer, Sidebar
│   │   └── admin/             # Admin-specific components
│   ├── hooks/                 # Custom React hooks
│   │   ├── useAuth.js         # Authentication hook
│   │   └── useFetch.js        # Data fetching hook
│   ├── lib/                   # Utilities
│   │   └── api.js             # API client
│   ├── styles/                # CSS styles
│   ├── public/                # Static assets
│   ├── __tests__/             # Jest tests
│   ├── package.json           # Dependencies & scripts
│   ├── jest.config.json       # Jest configuration
│   ├── jest.setup.js          # Jest setup
│   └── .env.local             # Local environment vars
│
├── docs/                      # Documentation
│   ├── README.md              # This directory index
│   ├── QUICKSTART.md
│   ├── ARCHITECTURE.md        # System design
│   ├── API.md                 # API reference
│   ├── TESTING.md
│   ├── DEPLOYMENT.md
│   └── archived/              # Old docs
│
├── .github/
│   └── workflows/
│       └── ci.yml             # GitHub Actions CI/CD
│
├── scripts/                   # Utility scripts
├── .gitignore
├── .env.example
└── README.md

```

## Data Models

### AdminUser
```python
id: int (primary key)
username: str (unique)
email: str
hashed_password: str
is_active: bool
created_at: datetime
last_login: datetime (nullable)
```

### Patent
```python
id: int (primary key)
title: str
description: str
video_url: str
is_published: bool
order: int
created_at: datetime
updated_at: datetime
```

### SiteConfig
```python
key: str (primary key)
value: str
updated_at: datetime
```

## Authentication Flow

```
1. User logs in (POST /api/v1/auth/login)
   ↓
2. Backend verifies credentials
   ↓
3. Backend creates JWT token (HS256 algorithm)
   ↓
4. Frontend stores token in secure cookie
   ↓
5. Frontend sends token in Authorization header for protected routes
   ↓
6. Backend verifies token before processing request
```

## API Versioning

Routes are organized by version:
- `/api/v1/` - Current stable API
- Future: `/api/v2/` will be available without breaking v1

This allows safe evolution of the API.

## Error Handling

All errors follow this pattern:
```json
{
  "detail": "Error message",
  "status_code": 400
}
```

Custom exceptions in `app/core/exceptions.py` handle:
- `InvalidCredentialsException` (401)
- `UserInactiveException` (403)
- `UnauthorizedException` (403)
- `ResourceNotFoundException` (404)
- `ValidationException` (422)

## Deployment

### Development
- Backend: `uvicorn` on localhost:8080
- Frontend: Next.js dev server on localhost:3000

### Production
- **Frontend**: Vercel (automatic CI/CD on push)
- **Backend**: AWS Amplify (manual deployment trigger)
- **Database**: PostgreSQL on AWS RDS

See [DEPLOYMENT.md](DEPLOYMENT.md) for deployment procedures.

## Testing

- **Backend**: pytest with fixtures for fixtures and test database
- **Frontend**: Jest + React Testing Library
- **CI/CD**: GitHub Actions runs on push/PR

See [TESTING.md](TESTING.md) for details.

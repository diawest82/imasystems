# IMA Systems Setup & Development Guide

Complete guide for developing IMA Systems.

## Table of Contents

- [Quick Start](#quick-start)
- [Architecture](#architecture)
- [Development](#development)
- [Testing](#testing)
- [Deployment](#deployment)
- [Troubleshooting](#troubleshooting)
- [Contributing](#contributing)

---

## Quick Start

Get the project running locally in 5 minutes:

```bash
# Backend
cd backend
pip install -r requirements.txt
python create_admin_user.py admin admin@test.com password123
python main.py

# Frontend (new terminal)
cd website
npm install
npm run dev
```

Visit:
- Frontend: http://localhost:3000
- Backend API: http://localhost:8080/api/v1/docs
- API Health: http://localhost:8080/health

See [docs/QUICKSTART.md](docs/QUICKSTART.md) for detailed setup.

---

## Architecture

```
Client (Next.js/React)
        ↓ HTTP
FastAPI Backend (Python)
        ↓ SQL
SQLite/PostgreSQL Database
```

- **Frontend**: Modern React components, reusable hooks, responsive design
- **Backend**: RESTful API with JWT auth, modular structure
- **Database**: SQLAlchemy ORM with Alembic migrations

Full architecture details: [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md)

---

## Development

### Project Structure

```
imasystems/
├── backend/          # FastAPI backend
│   ├── app/core      # Config, exceptions, logging
│   ├── app/api       # API routes (versioned)
│   ├── tests/        # Pytest test suite
│   └── alembic/      # Database migrations
├── website/          # Next.js frontend
│   ├── app/          # Next.js routes
│   ├── components/   # React components
│   ├── hooks/        # Custom React hooks
│   └── __tests__/    # Jest tests
└── docs/             # Documentation
```

### Adding a New Feature

#### Backend

1. Create database model in `backend/app/database/db.py`
2. Create Pydantic schema in `backend/app/schemas.py`
3. Create migration: `alembic revision --autogenerate -m "Add feature"`
4. Create routes in `backend/app/api/v1/endpoints/`
5. Add tests in `backend/tests/`
6. Update `backend/app/core/exceptions.py` if needed

#### Frontend

1. Create component in `website/components/`
2. Create hook if needed in `website/hooks/`
3. Use in page or other component
4. Add tests in `website/__tests__/`

### Code Style

**Backend**:
```bash
cd backend
black app/ tests/ main.py
isort app/ tests/ main.py
flake8 app/ tests/ main.py
```

**Frontend**:
```bash
cd website
npm run lint
npm run lint -- --fix  # Auto-fix
```

### Environment Variables

Copy `.env.example` to `.env` and customize:

```bash
cp .env.example backend/.env
cp .env.example website/.env.local
```

See [docs/DATABASE.md](docs/DATABASE.md) for database setup.

---

## Testing

### Backend Tests

```bash
cd backend

# Run all tests
pytest tests/ -v

# Run specific test
pytest tests/test_auth.py::test_login_success -v

# With coverage
pytest tests/ --cov=app --cov-report=html
```

### Frontend Tests

```bash
cd website

# Run all tests
npm test

# Run in watch mode
npm test -- --watch

# With coverage
npm test -- --coverage
```

### CI/CD Pipeline

Tests run automatically on push/PR via GitHub Actions (`.github/workflows/ci.yml`).

See [docs/TESTING.md](docs/TESTING.md) for complete testing guide.

---

## Database Migrations

Alembic manages database schema changes:

```bash
cd backend

# Apply all migrations
alembic upgrade head

# Create new migration
alembic revision --autogenerate -m "Description"

# Rollback
alembic downgrade -1
```

See [docs/DATABASE.md](docs/DATABASE.md) for migration guide.

---

## Deployment

### Frontend (Vercel)

```bash
cd website
vercel --prod
```

### Backend (AWS Amplify)

```bash
aws amplify start-job --app-id d2hpwj8zshf98p --branch-name main --job-type RELEASE
```

Full deployment guide: [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)

---

## Available Scripts

### Backend

```bash
cd backend

python main.py              # Start dev server
pytest tests/               # Run tests
python create_admin_user.py # Create admin user
alembic upgrade head        # Apply migrations
```

### Frontend

```bash
cd website

npm run dev                 # Start dev server
npm test                    # Run tests
npm run build               # Production build
npm run lint                # Check linting
npm run lint -- --fix       # Fix linting issues
```

---

## Troubleshooting

### Backend won't start

**Port already in use:**
```bash
# Change API_PORT in backend/.env
API_PORT=8081
```

**Database errors:**
```bash
# Delete and recreate
rm backend/app.db
python create_admin_user.py admin admin@test.com password123
```

**Import errors:**
```bash
cd backend
pip install --upgrade pip
pip install -r requirements.txt
```

### Frontend won't start

**Port already in use:**
```bash
npm run dev -- -p 3001
```

**Module not found:**
```bash
cd website
rm -rf node_modules package-lock.json
npm install
```

### Tests failing

See [docs/TESTING.md](docs/TESTING.md#troubleshooting)

---

## Contributing

1. Create a feature branch: `git checkout -b feature/my-feature`
2. Make changes and commit: `git commit -am 'Add feature'`
3. Push to GitHub: `git push origin feature/my-feature`
4. Create Pull Request
5. CI/CD pipeline runs automatically
6. After review, merge to main

### PR Checklist

- [ ] Tests pass locally
- [ ] Code follows style guide
- [ ] New tests added
- [ ] Documentation updated
- [ ] No console errors/warnings
- [ ] Database migrations created (if needed)

---

## Documentation

- [Architecture](docs/ARCHITECTURE.md) - System design
- [API Reference](docs/API.md) - Endpoint documentation
- [Testing Guide](docs/TESTING.md) - Testing strategies
- [Database](docs/DATABASE.md) - Migrations & schema
- [Deployment](docs/DEPLOYMENT.md) - Production setup
- [Quick Start](docs/QUICKSTART.md) - Getting started

---

## Support

For issues, questions, or suggestions:
1. Check documentation first
2. Search existing GitHub issues
3. Create new issue with detailed description

---

## License

[Your License Here]

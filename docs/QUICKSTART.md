# Quick Start Guide

Get IMA Systems running locally in 5 minutes.

## Prerequisites

- Python 3.11+
- Node.js 18+
- npm or yarn

## Backend Setup

```bash
cd backend

# Install dependencies
pip install -r requirements.txt

# Create initial database and admin user
python create_admin_user.py admin_username admin@example.com password123

# Start backend server
python main.py
```

Backend will be available at `http://localhost:8080`

## Frontend Setup

```bash
cd website

# Install dependencies
npm install

# Start development server
npm run dev
```

Frontend will be available at `http://localhost:3000`

## Verify Setup

### Backend health check
```bash
curl http://localhost:8080/health
```

### Frontend verification
Visit http://localhost:3000 in your browser

## Next Steps

- **Read the code**: Start with `backend/app/api/v1/endpoints/auth.py` for API examples
- **Run tests**: `pytest tests/` (backend) or `npm test` (frontend)
- **Check deployment**: See [DEPLOYMENT.md](DEPLOYMENT.md)
- **Review architecture**: See [ARCHITECTURE.md](ARCHITECTURE.md)

## Troubleshooting

### Port already in use
- Backend: Change `API_PORT` in `backend/.env`
- Frontend: Use `npm run dev -- -p 3001`

### Database errors
- Delete `backend/app.db` and restart

### Missing dependencies
```bash
# Backend
pip install --upgrade pip
pip install -r requirements.txt

# Frontend
npm ci  # Clean install
```

## Environment Variables

### Backend (.env)
```env
DATABASE_URL=sqlite:///./app.db
SECRET_KEY=your-secret-key-here
DEBUG=True
API_PORT=8080
CORS_ORIGINS=http://localhost:3000,http://localhost:8080
```

### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=http://localhost:8080/api
```

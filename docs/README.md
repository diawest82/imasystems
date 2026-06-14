# IMA Systems Documentation

Welcome to IMA Systems Group project documentation. This is your single source of truth for all technical and operational information.

## 📚 Core Documentation

### Getting Started
- **[QUICKSTART.md](QUICKSTART.md)** - Get the project running in 5 minutes
- **[ARCHITECTURE.md](ARCHITECTURE.md)** - System architecture and design decisions

### Development
- **[API.md](API.md)** - Complete API documentation
- **[BACKEND.md](BACKEND.md)** - Backend development guide
- **[FRONTEND.md](FRONTEND.md)** - Frontend development guide
- **[TESTING.md](TESTING.md)** - Testing strategies and setup

### Deployment & Operations
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Deployment procedures (Vercel + AWS Amplify)
- **[MONITORING.md](MONITORING.md)** - Monitoring and alerting setup
- **[TROUBLESHOOTING.md](TROUBLESHOOTING.md)** - Common issues and solutions

### Database
- **[DATABASE.md](DATABASE.md)** - Database structure and migrations

## 🔍 Index by Topic

### For New Developers
1. Read [QUICKSTART.md](QUICKSTART.md)
2. Review [ARCHITECTURE.md](ARCHITECTURE.md)
3. Check [BACKEND.md](BACKEND.md) or [FRONTEND.md](FRONTEND.md)
4. Reference [API.md](API.md) as needed

### For DevOps/Deployment
1. Start with [DEPLOYMENT.md](DEPLOYMENT.md)
2. Set up [MONITORING.md](MONITORING.md)
3. Have [TROUBLESHOOTING.md](TROUBLESHOOTING.md) ready

### For Testing
- See [TESTING.md](TESTING.md) for complete testing setup
- GitHub Actions CI/CD runs automatically on pull requests

## 📂 Archived Documentation

Old deployment and status files have been moved to [archived/](archived/) for reference.

## 🗝️ Key Files

- `.env` - Environment variables (local development)
- `.env.production` - Production environment
- `package.json` - Frontend dependencies and scripts
- `requirements.txt` - Backend dependencies
- `jest.config.json` - Frontend testing configuration
- `conftest.py` - Backend testing configuration

## 💡 Quick Commands

### Frontend
```bash
cd website
npm install
npm run dev        # Start dev server
npm run build      # Build for production
npm test          # Run tests
```

### Backend
```bash
cd backend
pip install -r requirements.txt
python main.py    # Start server
pytest tests/     # Run tests
```

### Deployment
```bash
# Frontend (Vercel)
vercel --prod

# Backend (AWS Amplify)
aws amplify start-job --app-id d2hpwj8zshf98p --branch-name main --job-type RELEASE
```

## 📞 Support

For questions about specific areas:
- Architecture: See [ARCHITECTURE.md](ARCHITECTURE.md)
- API issues: Check [API.md](API.md)
- Deployment problems: Reference [TROUBLESHOOTING.md](TROUBLESHOOTING.md)

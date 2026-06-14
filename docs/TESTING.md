# Testing Guide

Complete guide to testing IMA Systems.

## Overview

- **Backend**: pytest with SQLAlchemy test database
- **Frontend**: Jest + React Testing Library
- **CI/CD**: GitHub Actions runs all tests automatically

## Backend Testing

### Setup

```bash
cd backend
pip install -r requirements.txt
```

Tests automatically use in-memory SQLite database and won't affect production data.

### Running Tests

```bash
# Run all tests
pytest tests/

# Run specific file
pytest tests/test_auth.py

# Run with verbose output
pytest tests/ -v

# Run with coverage report
pytest tests/ --cov=app --cov-report=html
```

### Test Structure

```
backend/tests/
├── __init__.py
├── test_auth.py        # Authentication tests
├── test_patents.py     # Patent management tests
└── test_config.py      # Configuration tests
```

### Test Database Fixtures

`conftest.py` provides fixtures for all tests:

```python
def test_example(client, db, admin_user, auth_token):
    # client: TestClient with database
    # db: Database session
    # admin_user: Pre-created admin user
    # auth_token: Valid JWT token for that user
    pass
```

### Example Test

```python
def test_login_success(client, admin_user):
    """Test successful login"""
    response = client.post("/api/v1/auth/login", json={
        "username": "testadmin",
        "password": "testpass123"
    })
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"
```

### Best Practices

1. **Isolate tests**: Each test gets a fresh database
2. **Use fixtures**: Let pytest manage setup/teardown
3. **Test happy path AND errors**: Both success and failure cases
4. **Clear assertions**: Use descriptive assert messages
5. **No side effects**: Tests should not depend on execution order

## Frontend Testing

### Setup

```bash
cd website
npm install
```

This installs Jest and React Testing Library.

### Running Tests

```bash
# Run all tests
npm test

# Run in watch mode (re-run on file changes)
npm test -- --watch

# Generate coverage report
npm test -- --coverage
```

### Test Structure

```
website/__tests__/
├── Button.test.js          # Component tests
├── useAuth.test.js         # Hook tests
└── ...
```

### Test Configuration

- **jest.config.json** - Jest configuration
- **jest.setup.js** - Test environment setup

### Example Test

```javascript
import { render, screen, fireEvent } from '@testing-library/react';
import Button from '@/components/common/Button';

describe('Button Component', () => {
  it('renders with children', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('calls onClick handler', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Click</Button>);
    
    fireEvent.click(screen.getByText('Click'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});
```

### Best Practices

1. **Test behavior, not implementation**: What does the user see?
2. **Use testing library queries**: `getByText`, `getByRole`, not internal details
3. **Mock external dependencies**: API calls, third-party libraries
4. **Test user interactions**: Clicks, typing, form submissions
5. **Mock only what's necessary**: Real components when possible

## CI/CD Pipeline

GitHub Actions automatically runs tests on:
- Push to `main` or `develop` branches
- Pull requests to `main` or `develop`

### Workflow

See [.github/workflows/ci.yml](../.github/workflows/ci.yml)

**Runs:**
1. Backend tests (pytest)
2. Frontend tests (Jest)
3. Linting (flake8, black, eslint)
4. Build (both frontend and backend)

**Artifacts:**
- Code coverage reports
- Test results

### Local CI Simulation

To run the same checks locally before pushing:

```bash
# Backend
cd backend
pip install pytest flake8 black isort
pytest tests/
black app/ tests/ main.py
flake8 app/ tests/ main.py

# Frontend
cd ../website
npm test
npm run lint
npm run build
```

## Test Coverage

Target coverage: **80%+**

### Viewing Coverage Reports

**Backend:**
```bash
cd backend
pytest tests/ --cov=app --cov-report=html
# Open htmlcov/index.html in browser
```

**Frontend:**
```bash
cd website
npm test -- --coverage
# Coverage shown in terminal + coverage/ directory
```

## Adding New Tests

### Backend

1. Create test file in `tests/`:
```python
# tests/test_new_feature.py
def test_new_feature(client, auth_token):
    response = client.post("/api/v1/endpoint", json={...}, params={"token": auth_token})
    assert response.status_code == 200
```

2. Run tests:
```bash
pytest tests/test_new_feature.py -v
```

### Frontend

1. Create test file in `__tests__/`:
```javascript
// __tests__/NewComponent.test.js
import { render, screen } from '@testing-library/react';
import NewComponent from '@/components/NewComponent';

describe('NewComponent', () => {
  it('renders', () => {
    render(<NewComponent />);
    expect(screen.getByText('Expected text')).toBeInTheDocument();
  });
});
```

2. Run tests:
```bash
npm test -- NewComponent.test.js
```

## Debugging Tests

### Backend

```bash
# Run single test with output
pytest tests/test_auth.py::test_login_success -v -s

# Use pdb
import pdb; pdb.set_trace()
```

### Frontend

```bash
# Run single test
npm test -- Button.test.js

# Debug mode (opens browser)
npm test -- --inspect-brk Button.test.js
```

## Common Issues

### "Test database already exists"
```bash
# Clean up old test database
rm backend/test.db
```

### "Module not found" (Frontend)
```bash
# Reinstall dependencies
cd website
rm -rf node_modules package-lock.json
npm install
```

### Tests pass locally but fail in CI
- Check .env differences
- Verify Python/Node versions match
- Ensure all dependencies are listed

## Performance

- Backend tests: ~10-30 seconds
- Frontend tests: ~15-30 seconds
- Full CI pipeline: ~2-3 minutes

Tests run in parallel where possible to minimize time.

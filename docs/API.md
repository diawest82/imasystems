# API Documentation

Complete reference for IMA Systems API v1.

## Base URL

- **Development**: `http://localhost:8080/api/v1`
- **Production**: `https://api.imasystems.ai/api/v1`

## Authentication

Most endpoints require JWT authentication via query parameter or header.

**Query Parameter:**
```
GET /api/v1/patents?token=YOUR_TOKEN
```

**Header:**
```
Authorization: Bearer YOUR_TOKEN
```

## Error Responses

All errors follow this format:
```json
{
  "detail": "Error description",
  "status_code": 400
}
```

Common status codes:
- `200` - Success
- `201` - Created
- `400` - Bad request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not found
- `500` - Server error

---

## Authentication Endpoints

### POST /auth/login

Authenticate user and receive JWT token.

**Request:**
```json
{
  "username": "admin",
  "password": "password123"
}
```

**Response (200):**
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "token_type": "bearer",
  "username": "admin"
}
```

### POST /auth/verify

Verify a JWT token is valid.

**Query Parameters:**
- `token` (required) - JWT token to verify

**Response (200):**
```json
{
  "valid": true,
  "username": "admin"
}
```

### GET /auth/current-user

Get current authenticated user information.

**Query Parameters:**
- `token` (required) - Valid JWT token

**Response (200):**
```json
{
  "id": 1,
  "username": "admin",
  "email": "admin@example.com",
  "is_active": true,
  "created_at": "2024-01-15T10:30:00Z",
  "last_login": "2024-02-21T14:22:00Z"
}
```

### POST /auth/init-admin

Create initial admin user (development only).

**Request:**
```json
{
  "username": "admin",
  "email": "admin@example.com",
  "password": "secure_password_123"
}
```

**Response (200):**
```json
{
  "id": 1,
  "username": "admin",
  "email": "admin@example.com"
}
```

---

## Patent Endpoints

### GET /patents/

Get all patents.

**Query Parameters:**
- `published_only` (optional, bool) - Filter to published patents only

**Response (200):**
```json
[
  {
    "id": 1,
    "title": "Patent Title",
    "description": "Patent description",
    "video_url": "https://example.com/video",
    "is_published": true,
    "order": 1,
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-02-21T14:22:00Z"
  }
]
```

### GET /patents/published

Get published patents only (public endpoint).

**Response (200):**
```json
[
  {
    "id": 1,
    "title": "Published Patent",
    "description": "...",
    "video_url": "...",
    "is_published": true,
    "order": 1,
    "created_at": "2024-01-15T10:30:00Z",
    "updated_at": "2024-02-21T14:22:00Z"
  }
]
```

### GET /patents/{patent_id}

Get single patent by ID.

**Path Parameters:**
- `patent_id` (required, int) - Patent ID

**Response (200):**
```json
{
  "id": 1,
  "title": "Patent Title",
  "description": "...",
  "video_url": "...",
  "is_published": true,
  "order": 1,
  "created_at": "2024-01-15T10:30:00Z",
  "updated_at": "2024-02-21T14:22:00Z"
}
```

### POST /patents/

Create new patent (admin only).

**Query Parameters:**
- `token` (required) - Admin JWT token

**Request:**
```json
{
  "title": "New Patent",
  "description": "Patent description",
  "video_url": "https://example.com/video",
  "is_published": false,
  "order": 2
}
```

**Response (200):**
```json
{
  "id": 2,
  "title": "New Patent",
  "description": "...",
  "video_url": "...",
  "is_published": false,
  "order": 2,
  "created_at": "2024-02-21T14:30:00Z",
  "updated_at": "2024-02-21T14:30:00Z"
}
```

### PUT /patents/{patent_id}

Update patent (admin only).

**Path Parameters:**
- `patent_id` (required, int) - Patent ID

**Query Parameters:**
- `token` (required) - Admin JWT token

**Request:**
```json
{
  "title": "Updated Title",
  "is_published": true
}
```

**Response (200):**
Updated patent object

### DELETE /patents/{patent_id}

Delete patent (admin only).

**Path Parameters:**
- `patent_id` (required, int) - Patent ID

**Query Parameters:**
- `token` (required) - Admin JWT token

**Response (200):**
```json
{
  "message": "Patent deleted successfully"
}
```

---

## Configuration Endpoints

### GET /config/

Get all configuration (public).

**Response (200):**
```json
{
  "site_title": "IMA Systems",
  "site_description": "Building Tomorrow's Intelligent Systems"
}
```

### GET /config/{key}

Get specific configuration value.

**Path Parameters:**
- `key` (required, str) - Configuration key

**Response (200):**
```json
{
  "key": "site_title",
  "value": "IMA Systems",
  "updated_at": "2024-02-21T14:30:00Z"
}
```

### PUT /config/{key}

Update configuration (admin only).

**Path Parameters:**
- `key` (required, str) - Configuration key

**Query Parameters:**
- `token` (required) - Admin JWT token

**Request:**
```json
{
  "value": "New value"
}
```

**Response (200):**
Updated config object

### POST /config/

Create new configuration (admin only).

**Query Parameters:**
- `token` (required) - Admin JWT token
- `key` (required) - Configuration key
- `value` (required) - Configuration value

**Response (200):**
New config object

---

## Example Usage

### JavaScript/TypeScript

```javascript
// Login
const loginResponse = await fetch('http://localhost:8080/api/v1/auth/login', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    username: 'admin',
    password: 'password123'
  })
});

const { access_token } = await loginResponse.json();

// Get patents
const patentstResponse = await fetch(
  `http://localhost:8080/api/v1/patents?token=${access_token}`
);

const patents = await patentsResponse.json();
```

### Python/Requests

```python
import requests

# Login
login_response = requests.post(
    'http://localhost:8080/api/v1/auth/login',
    json={'username': 'admin', 'password': 'password123'}
)
token = login_response.json()['access_token']

# Get patents
patents_response = requests.get(
    f'http://localhost:8080/api/v1/patents',
    params={'token': token}
)
patents = patents_response.json()
```

---

## Rate Limiting

Currently not implemented. Will be added in future versions.

## API Changelog

### v1.0.0 (Current)
- Initial release
- Auth, Patents, Config endpoints
- JWT authentication

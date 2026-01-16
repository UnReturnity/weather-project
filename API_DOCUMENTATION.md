# API Documentation - Weather Forecast & Disaster Report

Base URL: `http://localhost:5000/api`

## Authentication

All protected endpoints require a JWT token in the Authorization header:
```
Authorization: Bearer <token>
```

---

## Auth Endpoints

### POST /auth/register
Register a new user.

**Request Body:**
```json
{
  "username": "string",
  "password": "string"
}
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "user": {
      "id": 1,
      "username": "string",
      "role": "user",
      "subscription": "free",
      "saldo": 0,
      "weather_quota": 10
    },
    "token": "jwt-token"
  }
}
```

### POST /auth/login
Login user.

**Request Body:**
```json
{
  "username": "string",
  "password": "string"
}
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "user": {
      "id": 1,
      "username": "string",
      "role": "user",
      "subscription": "free",
      "saldo": 0,
      "weather_quota": 10
    },
    "token": "jwt-token"
  }
}
```

### GET /auth/me
Get current user info (Protected).

**Response:**
```json
{
  "status": "success",
  "data": {
    "user": {
      "id": 1,
      "username": "string",
      "role": "user",
      "subscription": "free",
      "saldo": 0,
      "weather_quota": 10
    }
  }
}
```

---

## Weather Endpoints

### GET /weather?city=Jakarta
Get weather forecast for a city (Protected).

**Query Parameters:**
- `city` (required): City name

**Response:**
```json
{
  "status": "success",
  "data": {
    "temp": 28.5,
    "humidity": 75,
    "wind_speed": 3.2,
    "description": "cerah berawan",
    "icon": "02d",
    "city": "Jakarta",
    "country": "ID",
    "remaining_quota": 9
  }
}
```

**Error Response (Quota Exhausted):**
```json
{
  "status": "error",
  "message": "Quota cuaca Anda telah habis. Silakan upgrade ke premium untuk quota unlimited.",
  "remaining": 0
}
```

---

## Disaster Type Endpoints

### GET /disaster-types
Get all disaster types (with pagination).

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `search` (optional): Search term

**Response:**
```json
{
  "status": "success",
  "data": {
    "disaster_types": [
      {
        "id": 1,
        "name": "Banjir",
        "description": "Bencana banjir yang terjadi akibat luapan air",
        "icon": "/static/icons/icon-1234567890.png"
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 5,
      "totalPages": 1
    }
  }
}
```

### GET /disaster-types/:id
Get disaster type by ID.

**Response:**
```json
{
  "status": "success",
  "data": {
    "disaster_type": {
      "id": 1,
      "name": "Banjir",
      "description": "Bencana banjir yang terjadi akibat luapan air",
      "icon": "/static/icons/icon-1234567890.png"
    }
  }
}
```

### POST /disaster-types
Create disaster type (Admin only).

**Request (multipart/form-data):**
- `name` (required): Disaster type name
- `description` (optional): Description
- `icon` (optional): Image file

**Response:**
```json
{
  "status": "success",
  "data": {
    "disaster_type": {
      "id": 1,
      "name": "Banjir",
      "description": "Bencana banjir yang terjadi akibat luapan air",
      "icon": "/static/icons/icon-1234567890.png"
    }
  }
}
```

### PUT /disaster-types/:id
Update disaster type (Admin only).

**Request (multipart/form-data):**
- `name` (optional): Disaster type name
- `description` (optional): Description
- `icon` (optional): Image file

**Response:**
```json
{
  "status": "success",
  "data": {
    "disaster_type": {
      "id": 1,
      "name": "Banjir",
      "description": "Updated description",
      "icon": "/static/icons/icon-1234567890.png"
    }
  }
}
```

### DELETE /disaster-types/:id
Delete disaster type (Admin only).

**Response:**
```json
{
  "status": "success",
  "message": "Tipe bencana berhasil dihapus"
}
```

---

## Report Endpoints

### GET /reports
Get all reports (Protected, paginated).

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `search` (optional): Search term
- `disaster_type_id` (optional): Filter by disaster type

**Note:** Regular users only see their own reports. Admins see all reports.

**Response:**
```json
{
  "status": "success",
  "data": {
    "reports": [
      {
        "id": 1,
        "userId": 1,
        "disasterTypeId": 1,
        "location": "Jakarta Selatan",
        "description": "Banjir terjadi di daerah...",
        "image": "/static/reports/report-1234567890.jpg",
        "created_at": "2024-01-01T00:00:00.000Z",
        "user": {
          "id": 1,
          "username": "user1"
        },
        "disasterType": {
          "id": 1,
          "name": "Banjir",
          "icon": "/static/icons/icon-1234567890.png"
        }
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 20,
      "totalPages": 2
    }
  }
}
```

### GET /reports/:id
Get report by ID (Protected).

**Response:**
```json
{
  "status": "success",
  "data": {
    "report": {
      "id": 1,
      "userId": 1,
      "disasterTypeId": 1,
      "location": "Jakarta Selatan",
      "description": "Banjir terjadi di daerah...",
      "image": "/static/reports/report-1234567890.jpg",
      "user": {
        "id": 1,
        "username": "user1"
      },
      "disasterType": {
        "id": 1,
        "name": "Banjir",
        "description": "...",
        "icon": "/static/icons/icon-1234567890.png"
      }
    }
  }
}
```

### POST /reports
Create report (Protected).

**Request (multipart/form-data):**
- `disaster_type_id` (required): Disaster type ID
- `location` (required): Location string
- `description` (optional): Description text
- `image` (optional): Image file

**Response:**
```json
{
  "status": "success",
  "data": {
    "report": {
      "id": 1,
      "userId": 1,
      "disasterTypeId": 1,
      "location": "Jakarta Selatan",
      "description": "Banjir terjadi di daerah...",
      "image": "/static/reports/report-1234567890.jpg"
    }
  }
}
```

### PUT /reports/:id
Update report (Protected - owner or admin only).

**Request (multipart/form-data):**
- `disaster_type_id` (optional): Disaster type ID
- `location` (optional): Location string
- `description` (optional): Description text
- `image` (optional): Image file

**Response:**
```json
{
  "status": "success",
  "data": {
    "report": {
      "id": 1,
      "userId": 1,
      "disasterTypeId": 1,
      "location": "Updated location",
      "description": "Updated description",
      "image": "/static/reports/report-1234567890.jpg"
    }
  }
}
```

### DELETE /reports/:id
Delete report (Protected - owner or admin only).

**Response:**
```json
{
  "status": "success",
  "message": "Laporan berhasil dihapus"
}
```

---

## Transaction Endpoints

### GET /transactions
Get all transactions (Protected, paginated).

**Query Parameters:**
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 10)
- `type` (optional): Filter by type (topup, upgrade)

**Note:** Regular users only see their own transactions. Admins see all transactions.

**Response:**
```json
{
  "status": "success",
  "data": {
    "transactions": [
      {
        "id": 1,
        "userId": 1,
        "type": "topup",
        "amount": 50000,
        "created_at": "2024-01-01T00:00:00.000Z",
        "user": {
          "id": 1,
          "username": "user1"
        }
      }
    ],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 5,
      "totalPages": 1
    }
  }
}
```

### POST /transactions/topup
Top up saldo (Protected).

**Request Body:**
```json
{
  "amount": 50000
}
```

**Response:**
```json
{
  "status": "success",
  "data": {
    "transaction": {
      "id": 1,
      "userId": 1,
      "type": "topup",
      "amount": 50000,
      "created_at": "2024-01-01T00:00:00.000Z"
    },
    "user": {
      "id": 1,
      "saldo": 50000
    }
  }
}
```

### POST /transactions/upgrade
Upgrade to premium (Protected).

**Request Body:**
(No body required)

**Response:**
```json
{
  "status": "success",
  "data": {
    "transaction": {
      "id": 2,
      "userId": 1,
      "type": "upgrade",
      "amount": 50000,
      "created_at": "2024-01-01T00:00:00.000Z"
    },
    "user": {
      "id": 1,
      "subscription": "premium",
      "saldo": 0,
      "weather_quota": 999999
    }
  }
}
```

**Error Response (Insufficient Balance):**
```json
{
  "status": "error",
  "message": "Saldo tidak cukup",
  "required": 50000,
  "current_saldo": 25000
}
```

---

## User Endpoints

### GET /users/profile
Get user profile (Protected).

**Response:**
```json
{
  "status": "success",
  "data": {
    "user": {
      "id": 1,
      "username": "user1",
      "role": "user",
      "subscription": "free",
      "saldo": 0,
      "weather_quota": 10
    }
  }
}
```

---

## Error Response Format

All errors follow this format:
```json
{
  "status": "error",
  "message": "Error message here"
}
```

## Status Codes

- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error


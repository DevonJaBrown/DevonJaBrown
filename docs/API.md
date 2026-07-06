# Cadence AI API

## Base URL

`https://6a8af117c4c626321aadbe4a99b8b459.ctonew.app`

## Endpoints

### POST /api/waitlist

Join the early access waitlist.

**Request Body:**
```json
{
  "email": "artist@example.com"
}
```

**Success Response (201):**
```json
{
  "message": "Successfully joined the waitlist!"
}
```

**Error Responses:**
- `400` — Invalid or missing email
- `409` — Email already on the waitlist
- `500` — Server error

### GET /api/waitlist/count

Get total waitlist signup count.

**Success Response (200):**
```json
{
  "count": 42
}
```

## Database

The `waitlist` table uses Turso (SQLite):

```sql
CREATE TABLE IF NOT EXISTS waitlist (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
```
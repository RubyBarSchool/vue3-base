# API Contract

## Base URL

```
Development: http://localhost:3000/api
Production: [To be configured]
```

## Authentication

All authenticated requests require:
```
Authorization: Bearer <token>
```

## Endpoints

### Listings

#### GET /listings
Get paginated listings with filters.

**Query Parameters:**
- `category` (string, optional): Category slug
- `loc` (string, optional): Location slug
- `priceMin` (number, optional): Minimum price
- `priceMax` (number, optional): Maximum price
- `condition` (string, optional): new | used | refurbished
- `sort` (string, optional): newest | oldest | price_asc | price_desc | popular
- `pageSize` (number, default: 20): Items per page
- `cursor` (string, optional): Pagination cursor

**Response:**
```json
{
  "items": [Listing],
  "total": 100,
  "page": 1,
  "pageSize": 20,
  "hasMore": true,
  "cursor": "next_cursor_token"
}
```

#### GET /listings/:id
Get listing detail.

**Response:**
```json
Listing
```

#### POST /listings
Create new listing (multipart/form-data).

**Request:**
- `title` (string, required)
- `description` (string, required)
- `categoryId` (string, required)
- `price` (number, required)
- `condition` (string, optional)
- `locationId` (string, required)
- `images[]` (File[], optional)

**Response:**
```json
Listing
```

#### PUT /listings/:id
Update listing (multipart/form-data).

**Response:**
```json
Listing
```

#### GET /listings/:id/similar
Get similar listings.

**Query Parameters:**
- `categoryId` (string, required)

**Response:**
```json
[Listing]
```

### Categories

#### GET /categories/tree
Get category tree.

**Response:**
```json
[Category]
```

#### GET /categories/:slug
Get category by slug.

**Response:**
```json
Category
```

### Search

#### GET /search
Server-side search.

**Query Parameters:** Same as GET /listings, plus:
- `q` (string, required): Search query

**Response:** Same as GET /listings

### Auth

#### POST /auth/login
Login.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "password"
}
```

**Response:**
```json
{
  "user": User,
  "token": "jwt_token",
  "refreshToken": "refresh_token"
}
```

#### POST /auth/register
Register.

**Request:**
```json
{
  "username": "username",
  "email": "user@example.com",
  "password": "password"
}
```

**Response:** Same as login

#### GET /me
Get current user.

**Response:**
```json
User
```

### Favorites

#### GET /favorites
Get user favorites.

**Response:**
```json
[Listing]
```

#### POST /favorites/:listingId
Add to favorites.

**Response:**
```json
{ "success": true }
```

#### DELETE /favorites/:listingId
Remove from favorites.

**Response:**
```json
{ "success": true }
```

### Chat

#### GET /chat/rooms
Get chat rooms.

**Response:**
```json
[ChatRoom]
```

#### GET /chat/rooms/:id/messages
Get messages in room.

**Query Parameters:**
- `cursor` (string, optional): Pagination cursor

**Response:**
```json
{
  "items": [ChatMessage],
  "hasMore": true,
  "cursor": "next_cursor"
}
```

#### POST /chat/rooms/:id/messages
Send message.

**Request:**
```json
{
  "content": "Message text",
  "type": "text"
}
```

**Response:**
```json
ChatMessage
```

## Query Keys

Query keys are defined in `src/shared/utils/constants.ts`:

- `listings.list(filters)` - Listings list
- `listings.detail(id)` - Listing detail
- `categories.tree()` - Category tree
- `search.query(params)` - Search results
- `auth.me()` - Current user
- `favorites.lists()` - Favorites list
- `chat.rooms()` - Chat rooms
- `chat.messages(roomId)` - Chat messages

## Caching Rules

- Listings: 30s stale, 5min cache
- Detail: 60s stale, 5min cache
- Categories: 5min stale, 10min cache
- User: 2min stale, 5min cache

## Error Handling

All errors follow this format:
```json
{
  "message": "Error message",
  "code": "ERROR_CODE",
  "errors": {
    "field": ["Error message"]
  }
}
```

HTTP Status Codes:
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `403` - Forbidden
- `404` - Not Found
- `500` - Internal Server Error


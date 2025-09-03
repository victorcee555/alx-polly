# REST API Scaffold - Two Implementations

This project contains two different implementations of a simple REST API with the same endpoints:
- `GET /items` - Retrieve all items
- `POST /items` - Create a new item

## Implementation 1: Next.js API Routes

**Location**: `app/api/items/route.ts`

**Features**:
- Built-in Next.js API routes
- TypeScript support
- Automatic routing based on file structure
- Runs on the same port as your Next.js app

**Usage**:
```bash
# Start the Next.js development server
npm run dev
```

**Endpoints**:
- `GET http://localhost:3000/api/items`
- `POST http://localhost:3000/api/items`

**Example POST request**:
```json
{
  "name": "New Item",
  "description": "This is a new item"
}
```

## Implementation 2: Express.js Server

**Location**: `server/api-server.js`

**Features**:
- Standalone Express.js server
- CORS enabled
- Body parsing middleware
- Health check endpoint
- Runs on a separate port (3001)

**Usage**:
```bash
# Install dependencies first
npm install

# Start the Express API server
npm run api
```

**Endpoints**:
- `GET http://localhost:3001/items`
- `POST http://localhost:3001/items`
- `GET http://localhost:3001/health`

**Example POST request**:
```json
{
  "name": "New Item",
  "description": "This is a new item"
}
```

## Data Structure

Both APIs use the same item structure:
```typescript
{
  id: string;
  name: string;
  description: string;
  createdAt: Date;
}
```

## Testing the APIs

### Using curl:

**Next.js API (port 3000)**:
```bash
# Get all items
curl http://localhost:3000/api/items

# Create a new item
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Item","description":"Test Description"}'
```

**Express API (port 3001)**:
```bash
# Get all items
curl http://localhost:3001/items

# Create a new item
curl -X POST http://localhost:3001/items \
  -H "Content-Type: application/json" \
  -d '{"name":"Test Item","description":"Test Description"}'
```

### Using Postman or similar tools:

Set the appropriate URLs and use the same JSON payload structure for POST requests.

## Notes

- Both implementations use in-memory storage for simplicity
- In a production environment, you'd want to use a proper database
- The Express server includes CORS for cross-origin requests
- Both APIs include basic validation and error handling
- The Next.js implementation integrates seamlessly with your existing Next.js app
- The Express implementation runs independently and can be deployed separately

## Running Both Simultaneously

You can run both APIs at the same time:
1. Terminal 1: `npm run dev` (Next.js on port 3000)
2. Terminal 2: `npm run api` (Express on port 3001)

This allows you to compare both implementations and choose the one that best fits your needs.

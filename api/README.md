# Team Availability API

A Express + TypeScript server for managing team member availability and status.

## Features

- User authentication with JWT cookies
- Team member status management
- Real-time status updates
- Secure cookie-based authentication

## Tech Stack

- **Runtime**: Node.js with Express
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT with httpOnly cookies
- **Validation**: Zod schemas
- **Password Hashing**: bcryptjs

## Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Environment setup**:
   ```bash
   cp .env.example .env
   # Edit .env with your actual database URL and JWT secret
   ```

3. **Database setup**:
   ```bash
   npm run prisma:generate
   npm run prisma:migrate
   npm run seed
   ```

4. **Start development server**:
   ```bash
   npm run dev
   ```

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build TypeScript to JavaScript
- `npm run start` - Start production server
- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:deploy` - Deploy migrations to production
- `npm run seed` - Seed database with sample data

## API Endpoints

### Public Routes

- `POST /auth/login` - User login
- `POST /auth/logout` - User logout
- `GET /health` - Health check

### Protected Routes (require authentication)

- `GET /me` - Get current user info
- `PATCH /status` - Update user status
- `GET /statuses` - List other team members

## Environment Variables

- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - Secret key for JWT signing
- `NODE_ENV` - Environment (development/production)
- `PORT` - Server port (default: 3000)

## Database Schema

The API uses a simple User model with status tracking:

- **User**: id, username, password (hashed), fullName, status, timestamps
- **Status**: Working, WorkingRemotely, OnVacation, BusinessTrip

## Authentication

- Uses httpOnly cookies named "auth"
- JWT tokens with 7-day expiration
- Secure cookies in production environment
- CORS configured for localhost:5173 with credentials

## Development

The server is structured for easy testing:
- Main app is exported from `src/index.ts`
- Server only starts when run directly (not imported)
- All routes and middleware are modular
- TypeScript types for Express Request augmentation

## Testing

The API is designed to be testing-ready:

```javascript
// Import the app without starting the server
import app from './src/index.js';

// Use with testing frameworks like Jest, Mocha, or supertest
// The server won't start because it's imported, not run directly
```

**How it works:**
- When you run `npm run dev` or `node dist/index.js`, the server starts
- When you import the app in tests, the server condition is false, so no port binding occurs
- This allows clean testing without port conflicts or server management 
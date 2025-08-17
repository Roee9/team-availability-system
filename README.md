# Team Availability System

A full-stack application for managing team member availability and status, built with a modern tech stack.

## Project Layout

This is a monorepo containing two applications:

```
team-availability-system/
├── api/          # Express + TypeScript backend API
├── web/          # React + Vite frontend application
└── package.json  # Root workspace configuration
```

## Tech Stack

### Backend (API)
- **Runtime**: Node.js with Express
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT with httpOnly cookies
- **Validation**: Zod schemas
- **Password Hashing**: bcryptjs

### Frontend (Web)
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State Management**: React Query (TanStack Query)
- **Forms**: React Hook Form with Zod validation
- **UI Components**: Radix UI primitives

## Quick Start

**Note**: Docker Compose in this project is configured **only for the PostgreSQL database**.
The backend (API) and frontend (web) run locally with npm scripts.

### 1. Install Dependencies

```bash
# Install dependencies for both apps
npm install -w api -w web
```

### 2. Environment Setup

Both applications already have their `.env` files configured.
**Note**: Copy .env.example to .env and adjust values if needed.

### 3. Database Setup

```bash
# Start the PostgreSQL database
docker-compose up -d

# Navigate to API directory
cd api

# Generate Prisma client
npm run prisma:generate

# Run database migrations
npm run prisma:migrate

# Seed database with sample data
npm run seed
```

### 4. Start Development Servers

```bash
# From root directory - start both API and web
npm run dev

# Or start individually:
npm run api:dev    # API on port 4000
npm run web:dev    # Web on port 5173
```

## Database Configuration

### Docker Compose (Database Only)

A `docker-compose.yml` file is already configured in the root directory:

```yaml
version: "3.9"
services:
  db:
    image: postgres:16
    environment:
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: postgres
      POSTGRES_DB: team_availability
    ports: ["5432:5432"]
    volumes: ["db_data:/var/lib/postgresql/data"]
    healthcheck:
      test: ["CMD", "pg_isready", "-U", "postgres"]
      interval: 5s
      timeout: 3s
      retries: 10
volumes:
  db_data:
```

The database is now ready to use. The setup steps above will handle migrations and seeding.

## Seed Data

The system comes pre-configured with sample users:

| Username | Full Name | Status          | Password |
|----------|-----------|-----------------|----------|
| roee     | Roee      | Working         | pass1234 |
| maya     | Maya      | WorkingRemotely | pass1234 |
| dan      | Dan       | OnVacation      | pass1234 |
| liat     | Liat      | Working         | pass1234 |
| omri     | Omri      | BusinessTrip    | pass1234 |
| rina     | Rina      | Working         | pass1234 |

### Status Types

- **Working** - Standard office work
- **WorkingRemotely** - Working from home/remote location
- **OnVacation** - Personal time off (displayed in gray)
- **BusinessTrip** - Traveling for work

## API Endpoints

### Authentication
```bash
# Login
curl -X POST http://localhost:4000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "roee", "password": "pass1234"}' \
  -c cookies.txt

# Get current user info
curl -X GET http://localhost:4000/me \
  -b cookies.txt

# Update status
curl -X PATCH http://localhost:4000/status \
  -H "Content-Type: application/json" \
  -b cookies.txt \
  -d '{"status": "WorkingRemotely"}'

# Get team statuses
curl -X GET "http://localhost:4000/statuses?status=Working" \
  -b cookies.txt

# Logout
curl -X POST http://localhost:4000/auth/logout \
  -b cookies.txt
```

## System Architecture

```mermaid
graph LR
    A[Web App<br/>localhost:5173] --> B[API Server<br/>localhost:4000]
    B --> C[PostgreSQL<br/>localhost:5432]
    
    A --> D[React + Vite]
    B --> E[Express + TypeScript]
    C --> F[Prisma ORM]
    
    style A fill:#61dafb
    style B fill:#68a063
    style C fill:#336791
```

## Screenshots
### Login
![Login Screen](docs/screenshots/login.png)

### Team Status Board
![Team Board](docs/screenshots/team-board.png)

## Security Features

### Authentication
- **httpOnly Cookies**: JWT tokens stored in secure, httpOnly cookies
- **Password Security**: bcrypt hashing with salt rounds
- **Input Validation**: Zod schemas for all API endpoints
- **CORS**: Configured for localhost development

### Security Trade-offs
- **httpOnly vs LocalStorage**: Prevents XSS attacks but requires CSRF protection
- **JWT Expiration**: 7-day tokens for user convenience
- **Development vs Production**: Secure cookies only in production

## Development Scripts

### Root Level
```bash
npm run dev          # Start both API and web servers
npm run build        # Build both applications
npm run api:dev      # Start only API server
npm run web:dev      # Start only web server
npm run test:api     # Run API tests
npm run test:api:watch # Run API tests in watch mode
```

### API Directory
```bash
npm run dev          # Start development server
npm run build        # Build TypeScript
npm run start        # Start production server
npm run prisma:generate  # Generate Prisma client
npm run prisma:migrate   # Run migrations
npm run seed         # Seed database
npm run test         # Run API tests once (Vitest)
npm run test:watch   # Run API tests in watch mode (Vitest)
```

### Web Directory
```bash
npm run dev          # Start Vite dev server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## Testing

The API includes a comprehensive testing setup using Vitest with supertest for HTTP testing.

### Test Setup
- **Dependencies**: vitest, supertest, tsx, dotenv, execa
- **Configuration**: `api/vitest.config.ts` with Node environment and TypeScript support
- **Environment**: Separate test database (`app_test`) with `.env.test`
- **Structure**: `api/tests/setup.ts` handles migrations and test user creation

### Test Files
- **`auth.test.ts`** - Authentication tests (2 tests passing)
- **`status.test.ts`** - Status update tests (2 tests passing)

### Running Tests
```bash
# From API directory
npm run test          # Run once
npm run test:watch    # Watch mode

# From root directory  
npm run test:api      # Run once
npm run test:api:watch # Watch mode
```

### Test Coverage
User authentication, status updates, protected routes, database operations, JWT validation

The Vitest setup is fully integrated with Express app and Prisma configuration!

## Environment Variables

### API (.env)
```bash
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/team_availability"
JWT_SECRET="your-secret-key-here"
PORT=4000
NODE_ENV=development
CORS_ORIGIN="http://localhost:5173"
```

### Web (.env)
```bash
VITE_API_URL=http://localhost:4000
```

## Future Work

### Planned Features
- Real-time updates with WebSockets
- Team management and permissions
- Status scheduling and auto-updates
- Mobile app support
- Advanced reporting and analytics

### Technical Improvements
- Add comprehensive test coverage
- Implement rate limiting
- Add API documentation with OpenAPI/Swagger
- Set up CI/CD pipeline
- Add monitoring and logging
- Implement refresh token rotation

## Troubleshooting

### Common Issues
1. **Port conflicts**: Ensure ports 4000 (API) and 5173 (web) are available
2. **Database connection**: Verify PostgreSQL is running and accessible
3. **CORS errors**: Check that API is running on port 4000 and web on 5173
4. **Authentication issues**: Clear browser cookies and try logging in again

### Development Tips
- Use the root `npm run dev` command to start both servers simultaneously
- Check the API logs for detailed error information
- Use Prisma Studio (`npx prisma studio`) to inspect the database
- The web app will automatically reload when you make changes

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is private and proprietary for assignment purposes only. 
# Team Availability Web App

A modern React + TypeScript web application for managing team member availability and status.

## Features

- **User Authentication**: Secure login with JWT cookies
- **Status Management**: Update personal availability status
- **Team Overview**: View and filter team member statuses
- **Real-time Updates**: React Query for efficient data management
- **Modern UI**: Built with Tailwind CSS and shadcn/ui components
- **Responsive Design**: Works on desktop and mobile devices

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI primitives)
- **State Management**: TanStack React Query
- **HTTP Client**: Axios with interceptors
- **Form Handling**: React Hook Form + Zod validation
- **Routing**: React Router DOM
- **Date Formatting**: date-fns

## Prerequisites

- Node.js 18+ 
- npm or yarn
- The API server must be running (see `/api` folder)

## Setup

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Environment setup**:
   ```bash
   cp .env.example .env
   # Edit .env with your API URL (default: http://localhost:4000)
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   ├── StatusSelect.tsx    # Status update component
│   ├── FilterSelect.tsx    # Status filter component
│   └── MembersTable.tsx    # Team members table
├── lib/                # Utility functions and hooks
│   ├── api.ts          # Axios configuration
│   ├── hooks.ts        # React Query hooks
│   ├── format.ts       # Date formatting utilities
│   ├── utils.ts        # General utilities
│   └── use-toast.ts    # Toast notification hook
├── pages/              # Page components
│   ├── Login.tsx       # Login page
│   └── Statuses.tsx    # Main dashboard
├── router/             # Routing components
│   └── ProtectedRoute.tsx  # Authentication guard
├── types/              # TypeScript type definitions
│   └── index.ts        # Shared types
├── App.tsx             # Main app component
└── main.tsx            # Application entry point
```

## API Integration

The web app communicates with the backend API:

- **Base URL**: Configurable via `VITE_API_URL` environment variable
- **Authentication**: JWT tokens stored in httpOnly cookies
- **CORS**: Configured for credentials support
- **Error Handling**: Automatic 401 redirects to login

## Key Components

### StatusSelect
- Dropdown for selecting availability status
- Update button with loading state
- Prevents unnecessary updates

### FilterSelect
- Filters team members by status
- Updates URL query parameters
- Triggers automatic data refetch

### MembersTable
- Displays team member information
- Applies gray styling to "OnVacation" status
- Handles loading and empty states

## Authentication Flow

1. User visits `/login` page
2. Enters credentials (demo: roee/pass1234)
3. On success: redirected to `/statuses`
4. Protected routes check authentication via `/me` endpoint
5. 401 responses automatically redirect to login

## Demo Credentials

The app includes demo users for testing:
- **Usernames**: roee, maya, dan, liat, omri, rina
- **Password**: pass1234

## Development Notes

- **Hot Reload**: Vite provides fast development experience
- **Type Safety**: Full TypeScript coverage with strict mode
- **Component Library**: shadcn/ui components are fully customizable
- **State Management**: React Query handles server state efficiently
- **Form Validation**: Zod schemas ensure data integrity

## Browser Support

- Modern browsers with ES2020 support
- Chrome 90+, Firefox 88+, Safari 14+, Edge 90+ 
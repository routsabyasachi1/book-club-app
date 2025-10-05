# Book Club Application

A full-stack book club application built with React, TypeScript, Fastify, and PostgreSQL. This application allows users to manage authors and books with full CRUD operations.

## Tech Stack

### Frontend
- **Framework**: React 18 with TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS
- **HTTP Client**: Axios
- **Notifications**: React Hot Toast

### Backend
- **Framework**: Fastify
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Validation**: Zod

### Infrastructure
- **Containerization**: Docker & Docker Compose
- **Monorepo**: npm Workspaces

## Monorepo Structure

This project is organized as a monorepo using **npm workspaces**, which allows you to manage both frontend and backend packages from a single root directory.

### Benefits
- Single `npm install` at the root installs all dependencies
- Shared scripts for common tasks
- Unified version control
- Easier dependency management
- Run both applications concurrently with a single command

### Root-level Commands

From the project root, you can use these convenient scripts:

```bash
# Install all dependencies for both packages
npm install

# Run both backend and frontend concurrently
npm run dev

# Run backend only
npm run dev:backend

# Run frontend only
npm run dev:frontend

# Build both packages
npm run build

# Build backend only
npm run build:backend

# Build frontend only
npm run build:frontend

# Database commands (runs in backend workspace)
npm run db:migrate      # Run database migrations
npm run db:seed         # Seed the database
npm run db:generate     # Generate Prisma client
npm run db:studio       # Open Prisma Studio

# Clean all dependencies
npm run clean
```

## Project Structure

```
book-club-app/
├── backend/                 # Backend API
│   ├── prisma/             # Prisma schema and migrations
│   ├── src/
│   │   ├── config/         # Configuration files
│   │   ├── repositories/   # Data access layer
│   │   ├── routes/         # API routes
│   │   ├── schemas/        # Validation schemas
│   │   ├── services/       # Business logic
│   │   ├── index.ts        # Entry point
│   │   └── seed.ts         # Database seeder
│   ├── .env.example
│   ├── package.json
│   └── README.md
├── frontend/               # Frontend React app
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API service layer
│   │   ├── types/          # TypeScript types
│   │   ├── App.tsx         # Main app component
│   │   └── main.tsx        # Entry point
│   ├── .env.example
│   └── package.json
├── docker-compose.yml      # Docker Compose configuration
├── package.json            # Root package.json with workspace config
├── .gitignore              # Git ignore patterns
└── README.md              # This file
```

## Prerequisites

- Node.js (v18 or higher)
- Docker and Docker Compose
- npm or yarn

## Quick Start

### 1. Clone and Setup

```bash
cd book-club-app

# Install all dependencies using npm workspaces
npm install
```

### 2. Start the Database

Start PostgreSQL using Docker Compose:

```bash
docker-compose up -d
```

This will start a PostgreSQL database with:
- Database: `bookclub`
- User: `bookclub_user`
- Password: `bookclub_pass`
- Port: `5432`

### 3. Configure Environment Variables

```bash
# Copy environment files for both packages
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

### 4. Setup Database

```bash
# Generate Prisma Client
npm run db:generate

# Run migrations
npm run db:migrate

# Seed the database (optional)
npm run db:seed
```

### 5. Start Development Servers

**Option 1: Run both simultaneously (recommended)**
```bash
npm run dev
```

This will start both the backend (port 3000) and frontend (port 5173) concurrently.

**Option 2: Run separately**

Backend only:
```bash
npm run dev:backend
```

Frontend only (in another terminal):
```bash
npm run dev:frontend
```

The backend API will be available at `http://localhost:3000` and the frontend at `http://localhost:5173`.

## Environment Variables

### Backend (.env)

```env
DATABASE_URL=postgresql://bookclub_user:bookclub_pass@localhost:5432/bookclub
PORT=3000
NODE_ENV=development
```

### Frontend (.env)

```env
VITE_API_URL=http://localhost:3000
```

## API Endpoints

### Health Checks
- `GET /health` - General health check
- `GET /healthz` - Liveness probe
- `GET /readyz` - Readiness probe (includes DB connection check)

### Authors
- `GET /authors` - Get all authors
- `GET /authors/:id` - Get author by ID (includes associated books)
- `POST /authors` - Create new author
- `PUT /authors/:id` - Update author
- `DELETE /authors/:id` - Delete author (cascades to books)

### Books
- `GET /books` - Get all books (includes author information)
- `GET /books/:id` - Get book by ID (includes author information)
- `POST /books` - Create new book
- `PUT /books/:id` - Update book
- `DELETE /books/:id` - Delete book

## Features

### Frontend Features
- ✅ Tab-based navigation between Books and Authors
- ✅ Full CRUD operations for both Books and Authors
- ✅ Form validation with inline error messages
- ✅ Loading states with spinners
- ✅ Empty states when no data exists
- ✅ Success/error toast notifications
- ✅ Responsive design with TailwindCSS
- ✅ Confirmation dialogs for deletions
- ✅ Clean and intuitive UI

### Backend Features
- ✅ RESTful API design
- ✅ Request validation with Zod
- ✅ Proper error handling (400/404/500)
- ✅ Type-safe database queries with Prisma
- ✅ Database migrations
- ✅ Seed data for testing
- ✅ Health check endpoints
- ✅ CORS enabled
- ✅ Layered architecture (routes → services → repositories)
- ✅ Graceful shutdown handling

## Development

### Backend Scripts

```bash
npm run dev          # Start development server with hot reload
npm run build        # Build for production
npm start            # Run production build
npm run migrate      # Run database migrations
npm run seed         # Seed database with sample data
npm run db:generate  # Generate Prisma client
npm run db:studio    # Open Prisma Studio
```

### Frontend Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
```

## Production Deployment

### Backend

1. Set environment variables appropriately
2. Run migrations: `npm run migrate:deploy`
3. Build: `npm run build`
4. Start: `npm start`

### Frontend

1. Update `VITE_API_URL` to production backend URL
2. Build: `npm run build`
3. Serve the `dist` folder with a static file server

## Database Schema

### Authors Table
```sql
- id (integer, primary key)
- name (string)
- bio (string, nullable)
- created_at (timestamp)
- updated_at (timestamp)
```

### Books Table
```sql
- id (integer, primary key)
- title (string)
- author_id (integer, foreign key to authors)
- description (string, nullable)
- published_year (integer, nullable)
- created_at (timestamp)
- updated_at (timestamp)
```

## Architecture Highlights

### Scalability
- Stateless backend design
- Environment-based configuration
- Database connection pooling
- Health check endpoints for orchestration

### Maintainability
- Modular code structure
- Clear separation of concerns
- Type safety with TypeScript
- Consistent error handling
- Comprehensive validation

## Troubleshooting

### Database Connection Issues

1. Ensure Docker is running: `docker ps`
2. Check if PostgreSQL container is up: `docker-compose ps`
3. Verify environment variables in `.env` files

### Port Already in Use

- Backend (3000): Change `PORT` in `backend/.env`
- Frontend (5173): Vite will automatically use next available port
- Database (5432): Change port mapping in `docker-compose.yml`

### Migration Issues

```bash
# Reset database (WARNING: This will delete all data)
cd backend
npx prisma migrate reset
npm run migrate
npm run seed
```

## License

MIT

## Support

For issues and questions, please refer to the individual README files in the `backend/` and `frontend/` directories for more detailed information.

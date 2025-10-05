# Book Club Backend

A TypeScript-based backend API built with Fastify and Prisma for managing a book club application.

## Tech Stack

- **Framework**: Fastify
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Validation**: Zod

## Prerequisites

- Node.js (v18 or higher)
- Docker and Docker Compose
- npm or yarn

## Environment Variables

Create a `.env` file in the backend directory:

```env
DATABASE_URL=postgresql://bookclub_user:bookclub_pass@localhost:5432/bookclub
PORT=3000
NODE_ENV=development
```

See `.env.example` for reference.

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Start Database

From the project root directory:

```bash
docker-compose up -d
```

### 3. Generate Prisma Client

```bash
npm run db:generate
```

### 4. Run Migrations

```bash
npm run migrate
```

### 5. Seed the Database (Optional)

```bash
npm run seed
```

### 6. Start Development Server

```bash
npm run dev
```

The server will start at `http://localhost:3000`.

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Run production build
- `npm run migrate` - Run database migrations
- `npm run migrate:deploy` - Deploy migrations (production)
- `npm run seed` - Seed the database with sample data
- `npm run db:generate` - Generate Prisma client
- `npm run db:studio` - Open Prisma Studio (database GUI)

## API Endpoints

### Health Checks

- `GET /health` - General health check
- `GET /healthz` - Liveness probe
- `GET /readyz` - Readiness probe (checks database connection)

### Authors

- `GET /authors` - Get all authors
- `GET /authors/:id` - Get author by ID (includes books)
- `POST /authors` - Create new author
- `PUT /authors/:id` - Update author
- `DELETE /authors/:id` - Delete author

**Author Schema:**
```json
{
  "name": "string (required)",
  "bio": "string (optional)"
}
```

### Books

- `GET /books` - Get all books (includes author info)
- `GET /books/:id` - Get book by ID (includes author info)
- `POST /books` - Create new book
- `PUT /books/:id` - Update book
- `DELETE /books/:id` - Delete book

**Book Schema:**
```json
{
  "title": "string (required)",
  "authorId": "number (required)",
  "description": "string (optional)",
  "publishedYear": "number (optional)"
}
```

## Database Schema

### Authors Table
- `id` - Integer (Primary Key)
- `name` - String
- `bio` - String (nullable)
- `created_at` - DateTime
- `updated_at` - DateTime

### Books Table
- `id` - Integer (Primary Key)
- `title` - String
- `author_id` - Integer (Foreign Key to authors)
- `description` - String (nullable)
- `published_year` - Integer (nullable)
- `created_at` - DateTime
- `updated_at` - DateTime

## Error Handling

The API returns appropriate HTTP status codes:

- `200` - Success
- `201` - Created
- `204` - No Content (successful deletion)
- `400` - Bad Request (validation errors)
- `404` - Not Found
- `500` - Internal Server Error

## Architecture

The backend follows a layered architecture:

```
src/
├── config/         # Configuration files (database, env)
├── schemas/        # Zod validation schemas
├── repositories/   # Data access layer
├── services/       # Business logic layer
├── routes/         # API route handlers
├── index.ts        # Application entry point
└── seed.ts         # Database seeder
```

## Production Considerations

- Environment-based configuration
- Stateless design for horizontal scaling
- Health check endpoints for container orchestration
- Graceful shutdown handling
- Database connection pooling via Prisma
- Request validation and error handling

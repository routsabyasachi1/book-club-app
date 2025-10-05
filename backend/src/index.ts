import Fastify from 'fastify';
import cors from '@fastify/cors';
import { config } from './config/env';
import { authorRoutes } from './routes/author.routes';
import { bookRoutes } from './routes/book.routes';
import prisma from './config/database';

const fastify = Fastify({
  logger: config.nodeEnv === 'development',
});

async function start() {
  try {
    // Register CORS
    await fastify.register(cors, {
      origin: true, // Allow all origins in development
    });

    // Health check endpoint
    fastify.get('/health', async () => {
      return { status: 'ok', timestamp: new Date().toISOString() };
    });

    // Liveness probe
    fastify.get('/healthz', async () => {
      return { status: 'alive' };
    });

    // Readiness probe
    fastify.get('/readyz', async (request, reply) => {
      try {
        await prisma.$queryRaw`SELECT 1`;
        return { status: 'ready' };
      } catch (error) {
        return reply.status(503).send({ status: 'not ready' });
      }
    });

    // Register routes
    await fastify.register(authorRoutes);
    await fastify.register(bookRoutes);

    // Start server
    await fastify.listen({ port: config.port, host: '0.0.0.0' });
    console.log(`Server is running on http://localhost:${config.port}`);
  } catch (error) {
    fastify.log.error(error);
    await prisma.$disconnect();
    process.exit(1);
  }
}

// Handle graceful shutdown
const shutdown = async () => {
  console.log('Shutting down gracefully...');
  await fastify.close();
  await prisma.$disconnect();
  process.exit(0);
};

process.on('SIGTERM', shutdown);
process.on('SIGINT', shutdown);

start();

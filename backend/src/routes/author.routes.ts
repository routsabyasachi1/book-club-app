import { FastifyInstance } from 'fastify';
import { AuthorService } from '../services/author.service';
import {
  createAuthorSchema,
  updateAuthorSchema,
  authorIdSchema,
} from '../schemas/author.schema';

export async function authorRoutes(fastify: FastifyInstance) {
  const authorService = new AuthorService();

  // Get all authors
  fastify.get('/authors', async (request, reply) => {
    try {
      const authors = await authorService.getAllAuthors();
      return reply.send(authors);
    } catch (error) {
      return reply.status(500).send({ error: 'Internal server error' });
    }
  });

  // Get author by ID
  fastify.get('/authors/:id', async (request, reply) => {
    try {
      const { id } = authorIdSchema.parse(request.params);
      const author = await authorService.getAuthorById(id);
      return reply.send(author);
    } catch (error) {
      if (error instanceof Error && error.message === 'Author not found') {
        return reply.status(404).send({ error: 'Author not found' });
      }
      return reply.status(400).send({ error: 'Invalid request' });
    }
  });

  // Create author
  fastify.post('/authors', async (request, reply) => {
    try {
      const data = createAuthorSchema.parse(request.body);
      const author = await authorService.createAuthor(data);
      return reply.status(201).send(author);
    } catch (error) {
      if (error instanceof Error && error.name === 'ZodError') {
        return reply.status(400).send({ error: 'Validation error', details: error });
      }
      return reply.status(400).send({ error: 'Invalid request' });
    }
  });

  // Update author
  fastify.put('/authors/:id', async (request, reply) => {
    try {
      const { id } = authorIdSchema.parse(request.params);
      const data = updateAuthorSchema.parse(request.body);
      const author = await authorService.updateAuthor(id, data);
      return reply.send(author);
    } catch (error) {
      if (error instanceof Error && error.message === 'Author not found') {
        return reply.status(404).send({ error: 'Author not found' });
      }
      if (error instanceof Error && error.name === 'ZodError') {
        return reply.status(400).send({ error: 'Validation error', details: error });
      }
      return reply.status(400).send({ error: 'Invalid request' });
    }
  });

  // Delete author
  fastify.delete('/authors/:id', async (request, reply) => {
    try {
      const { id } = authorIdSchema.parse(request.params);
      await authorService.deleteAuthor(id);
      return reply.status(204).send();
    } catch (error) {
      if (error instanceof Error && error.message === 'Author not found') {
        return reply.status(404).send({ error: 'Author not found' });
      }
      return reply.status(400).send({ error: 'Invalid request' });
    }
  });
}

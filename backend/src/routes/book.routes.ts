import { FastifyInstance } from 'fastify';
import { BookService } from '../services/book.service';
import {
  createBookSchema,
  updateBookSchema,
  bookIdSchema,
} from '../schemas/book.schema';

export async function bookRoutes(fastify: FastifyInstance) {
  const bookService = new BookService();

  // Get all books
  fastify.get('/books', async (request, reply) => {
    try {
      const books = await bookService.getAllBooks();
      return reply.send(books);
    } catch (error) {
      return reply.status(500).send({ error: 'Internal server error' });
    }
  });

  // Get book by ID
  fastify.get('/books/:id', async (request, reply) => {
    try {
      const { id } = bookIdSchema.parse(request.params);
      const book = await bookService.getBookById(id);
      return reply.send(book);
    } catch (error) {
      if (error instanceof Error && error.message === 'Book not found') {
        return reply.status(404).send({ error: 'Book not found' });
      }
      return reply.status(400).send({ error: 'Invalid request' });
    }
  });

  // Create book
  fastify.post('/books', async (request, reply) => {
    try {
      const data = createBookSchema.parse(request.body);
      const book = await bookService.createBook(data);
      return reply.status(201).send(book);
    } catch (error) {
      if (error instanceof Error && error.name === 'ZodError') {
        return reply.status(400).send({ error: 'Validation error', details: error });
      }
      return reply.status(400).send({ error: 'Invalid request' });
    }
  });

  // Update book
  fastify.put('/books/:id', async (request, reply) => {
    try {
      const { id } = bookIdSchema.parse(request.params);
      const data = updateBookSchema.parse(request.body);
      const book = await bookService.updateBook(id, data);
      return reply.send(book);
    } catch (error) {
      if (error instanceof Error && error.message === 'Book not found') {
        return reply.status(404).send({ error: 'Book not found' });
      }
      if (error instanceof Error && error.name === 'ZodError') {
        return reply.status(400).send({ error: 'Validation error', details: error });
      }
      return reply.status(400).send({ error: 'Invalid request' });
    }
  });

  // Delete book
  fastify.delete('/books/:id', async (request, reply) => {
    try {
      const { id } = bookIdSchema.parse(request.params);
      await bookService.deleteBook(id);
      return reply.status(204).send();
    } catch (error) {
      if (error instanceof Error && error.message === 'Book not found') {
        return reply.status(404).send({ error: 'Book not found' });
      }
      return reply.status(400).send({ error: 'Invalid request' });
    }
  });
}

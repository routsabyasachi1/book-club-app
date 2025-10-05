import { BookRepository } from '../repositories/book.repository';
import { CreateBookInput, UpdateBookInput } from '../schemas/book.schema';

export class BookService {
  private repository: BookRepository;

  constructor() {
    this.repository = new BookRepository();
  }

  async getAllBooks() {
    return this.repository.findAll();
  }

  async getBookById(id: number) {
    const book = await this.repository.findById(id);
    if (!book) {
      throw new Error('Book not found');
    }
    return book;
  }

  async createBook(data: CreateBookInput) {
    return this.repository.create(data);
  }

  async updateBook(id: number, data: UpdateBookInput) {
    await this.getBookById(id); // Check if exists
    return this.repository.update(id, data);
  }

  async deleteBook(id: number) {
    await this.getBookById(id); // Check if exists
    return this.repository.delete(id);
  }
}

import { AuthorRepository } from '../repositories/author.repository';
import { CreateAuthorInput, UpdateAuthorInput } from '../schemas/author.schema';

export class AuthorService {
  private repository: AuthorRepository;

  constructor() {
    this.repository = new AuthorRepository();
  }

  async getAllAuthors() {
    return this.repository.findAll();
  }

  async getAuthorById(id: number) {
    const author = await this.repository.findById(id);
    if (!author) {
      throw new Error('Author not found');
    }
    return author;
  }

  async createAuthor(data: CreateAuthorInput) {
    return this.repository.create(data);
  }

  async updateAuthor(id: number, data: UpdateAuthorInput) {
    await this.getAuthorById(id); // Check if exists
    return this.repository.update(id, data);
  }

  async deleteAuthor(id: number) {
    await this.getAuthorById(id); // Check if exists
    return this.repository.delete(id);
  }
}

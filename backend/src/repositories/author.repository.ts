import prisma from '../config/database';
import { CreateAuthorInput, UpdateAuthorInput } from '../schemas/author.schema';

export class AuthorRepository {
  async findAll() {
    return prisma.author.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: number) {
    return prisma.author.findUnique({
      where: { id },
      include: { books: true },
    });
  }

  async create(data: CreateAuthorInput) {
    return prisma.author.create({
      data,
    });
  }

  async update(id: number, data: UpdateAuthorInput) {
    return prisma.author.update({
      where: { id },
      data,
    });
  }

  async delete(id: number) {
    return prisma.author.delete({
      where: { id },
    });
  }
}

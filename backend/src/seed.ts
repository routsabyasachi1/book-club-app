import prisma from './config/database';

async function seed() {
  console.log('Starting database seed...');

  try {
    // Create authors
    const author1 = await prisma.author.create({
      data: {
        name: 'J.K. Rowling',
        bio: 'British author, best known for the Harry Potter series.',
      },
    });

    const author2 = await prisma.author.create({
      data: {
        name: 'George R.R. Martin',
        bio: 'American novelist and short story writer, author of A Song of Ice and Fire.',
      },
    });

    const author3 = await prisma.author.create({
      data: {
        name: 'J.R.R. Tolkien',
        bio: 'English writer and philologist, author of The Lord of the Rings.',
      },
    });

    // Create books
    await prisma.book.createMany({
      data: [
        {
          title: "Harry Potter and the Philosopher's Stone",
          authorId: author1.id,
          description: 'The first book in the Harry Potter series.',
          publishedYear: 1997,
        },
        {
          title: 'Harry Potter and the Chamber of Secrets',
          authorId: author1.id,
          description: 'The second book in the Harry Potter series.',
          publishedYear: 1998,
        },
        {
          title: 'A Game of Thrones',
          authorId: author2.id,
          description: 'The first book in A Song of Ice and Fire series.',
          publishedYear: 1996,
        },
        {
          title: 'A Clash of Kings',
          authorId: author2.id,
          description: 'The second book in A Song of Ice and Fire series.',
          publishedYear: 1998,
        },
        {
          title: 'The Fellowship of the Ring',
          authorId: author3.id,
          description: 'The first volume of The Lord of the Rings.',
          publishedYear: 1954,
        },
        {
          title: 'The Two Towers',
          authorId: author3.id,
          description: 'The second volume of The Lord of the Rings.',
          publishedYear: 1954,
        },
        {
          title: 'The Return of the King',
          authorId: author3.id,
          description: 'The third volume of The Lord of the Rings.',
          publishedYear: 1955,
        },
      ],
    });

    console.log('Database seeded successfully!');
  } catch (error) {
    console.error('Error seeding database:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

seed();

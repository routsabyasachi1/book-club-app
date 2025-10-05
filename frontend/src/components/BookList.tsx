import { useState, useEffect } from 'react';
import { booksApi } from '../services/api';
import { Book } from '../types';
import toast from 'react-hot-toast';

interface BookListProps {
  onEdit: (book: Book) => void;
  refresh: number;
}

export default function BookList({ onEdit, refresh }: BookListProps) {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBooks();
  }, [refresh]);

  const loadBooks = async () => {
    try {
      setLoading(true);
      const data = await booksApi.getAll();
      setBooks(data);
    } catch (error) {
      toast.error('Failed to load books');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this book?')) return;

    try {
      await booksApi.delete(id);
      toast.success('Book deleted successfully');
      loadBooks();
    } catch (error) {
      toast.error('Failed to delete book');
      console.error(error);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No books found. Add your first book!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {books.map((book) => (
        <div
          key={book.id}
          className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
        >
          <h3 className="text-xl font-semibold text-gray-800 mb-2">{book.title}</h3>
          <p className="text-sm text-gray-600 mb-2">
            by <span className="font-medium">{book.author?.name}</span>
          </p>
          {book.publishedYear && (
            <p className="text-sm text-gray-500 mb-3">Published: {book.publishedYear}</p>
          )}
          {book.description && (
            <p className="text-gray-600 text-sm mb-4 line-clamp-3">{book.description}</p>
          )}
          <div className="flex gap-2 mt-4">
            <button
              onClick={() => onEdit(book)}
              className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              Edit
            </button>
            <button
              onClick={() => handleDelete(book.id)}
              className="flex-1 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors"
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

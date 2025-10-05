import { useState } from 'react';
import BookList from '../components/BookList';
import BookForm from '../components/BookForm';
import { Book } from '../types';

export default function BooksPage() {
  const [showForm, setShowForm] = useState(false);
  const [editingBook, setEditingBook] = useState<Book | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleEdit = (book: Book) => {
    setEditingBook(book);
    setShowForm(true);
  };

  const handleSuccess = () => {
    setShowForm(false);
    setEditingBook(null);
    setRefreshKey((prev) => prev + 1);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingBook(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Books</h1>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            Add Book
          </button>
        )}
      </div>

      {showForm && (
        <BookForm
          book={editingBook}
          onSuccess={handleSuccess}
          onCancel={handleCancel}
        />
      )}

      <BookList onEdit={handleEdit} refresh={refreshKey} />
    </div>
  );
}

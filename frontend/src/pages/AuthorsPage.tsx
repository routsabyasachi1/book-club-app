import { useState } from 'react';
import AuthorList from '../components/AuthorList';
import AuthorForm from '../components/AuthorForm';
import { Author } from '../types';

export default function AuthorsPage() {
  const [showForm, setShowForm] = useState(false);
  const [editingAuthor, setEditingAuthor] = useState<Author | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleEdit = (author: Author) => {
    setEditingAuthor(author);
    setShowForm(true);
  };

  const handleSuccess = () => {
    setShowForm(false);
    setEditingAuthor(null);
    setRefreshKey((prev) => prev + 1);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingAuthor(null);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8 flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Authors</h1>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors"
          >
            Add Author
          </button>
        )}
      </div>

      {showForm && (
        <AuthorForm
          author={editingAuthor}
          onSuccess={handleSuccess}
          onCancel={handleCancel}
        />
      )}

      <AuthorList onEdit={handleEdit} refresh={refreshKey} />
    </div>
  );
}

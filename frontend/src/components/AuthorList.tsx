import { useState, useEffect } from 'react';
import { authorsApi } from '../services/api';
import { Author } from '../types';
import toast from 'react-hot-toast';

interface AuthorListProps {
  onEdit: (author: Author) => void;
  refresh: number;
}

export default function AuthorList({ onEdit, refresh }: AuthorListProps) {
  const [authors, setAuthors] = useState<Author[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAuthors();
  }, [refresh]);

  const loadAuthors = async () => {
    try {
      setLoading(true);
      const data = await authorsApi.getAll();
      setAuthors(data);
    } catch (error) {
      toast.error('Failed to load authors');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Are you sure you want to delete this author?')) return;

    try {
      await authorsApi.delete(id);
      toast.success('Author deleted successfully');
      loadAuthors();
    } catch (error) {
      toast.error('Failed to delete author');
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

  if (authors.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No authors found. Create your first author!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {authors.map((author) => (
        <div
          key={author.id}
          className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition-shadow"
        >
          <h3 className="text-xl font-semibold text-gray-800 mb-2">{author.name}</h3>
          {author.bio && (
            <p className="text-gray-600 text-sm mb-4 line-clamp-3">{author.bio}</p>
          )}
          <div className="flex gap-2 mt-4">
            <button
              onClick={() => onEdit(author)}
              className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
            >
              Edit
            </button>
            <button
              onClick={() => handleDelete(author.id)}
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

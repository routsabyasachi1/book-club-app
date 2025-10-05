import { useState, useEffect } from 'react';
import { booksApi, authorsApi } from '../services/api';
import { Book, CreateBookInput, Author } from '../types';
import toast from 'react-hot-toast';

interface BookFormProps {
  book: Book | null;
  onSuccess: () => void;
  onCancel: () => void;
}

export default function BookForm({ book, onSuccess, onCancel }: BookFormProps) {
  const [formData, setFormData] = useState<CreateBookInput>({
    title: '',
    authorId: 0,
    description: '',
    publishedYear: undefined,
  });
  const [authors, setAuthors] = useState<Author[]>([]);
  const [errors, setErrors] = useState<{ title?: string; authorId?: string; publishedYear?: string }>({});
  const [submitting, setSubmitting] = useState(false);
  const [loadingAuthors, setLoadingAuthors] = useState(true);

  useEffect(() => {
    loadAuthors();
  }, []);

  useEffect(() => {
    if (book) {
      setFormData({
        title: book.title,
        authorId: book.authorId,
        description: book.description || '',
        publishedYear: book.publishedYear || undefined,
      });
    } else {
      setFormData({
        title: '',
        authorId: 0,
        description: '',
        publishedYear: undefined,
      });
    }
    setErrors({});
  }, [book]);

  const loadAuthors = async () => {
    try {
      setLoadingAuthors(true);
      const data = await authorsApi.getAll();
      setAuthors(data);
    } catch (error) {
      toast.error('Failed to load authors');
      console.error(error);
    } finally {
      setLoadingAuthors(false);
    }
  };

  const validate = (): boolean => {
    const newErrors: { title?: string; authorId?: string; publishedYear?: string } = {};

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }

    if (!formData.authorId || formData.authorId === 0) {
      newErrors.authorId = 'Please select an author';
    }

    if (formData.publishedYear) {
      const year = Number(formData.publishedYear);
      const currentYear = new Date().getFullYear();
      if (year < 1000 || year > currentYear + 1) {
        newErrors.publishedYear = `Year must be between 1000 and ${currentYear + 1}`;
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    try {
      setSubmitting(true);
      const submitData = {
        ...formData,
        publishedYear: formData.publishedYear ? Number(formData.publishedYear) : undefined,
      };

      if (book) {
        await booksApi.update(book.id, submitData);
        toast.success('Book updated successfully');
      } else {
        await booksApi.create(submitData);
        toast.success('Book created successfully');
      }
      onSuccess();
    } catch (error) {
      toast.error('Failed to save book');
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingAuthors) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="flex justify-center items-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        </div>
      </div>
    );
  }

  if (authors.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <div className="text-center py-8">
          <p className="text-gray-600 mb-4">No authors available. Please create an author first.</p>
          <button
            onClick={onCancel}
            className="bg-gray-300 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-400 transition-colors"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 mb-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        {book ? 'Edit Book' : 'Add New Book'}
      </h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
            Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="title"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.title ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="Enter book title"
          />
          {errors.title && (
            <p className="mt-1 text-sm text-red-500">{errors.title}</p>
          )}
        </div>

        <div className="mb-4">
          <label htmlFor="authorId" className="block text-sm font-medium text-gray-700 mb-2">
            Author <span className="text-red-500">*</span>
          </label>
          <select
            id="authorId"
            value={formData.authorId}
            onChange={(e) => setFormData({ ...formData, authorId: Number(e.target.value) })}
            className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.authorId ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            <option value={0}>Select an author</option>
            {authors.map((author) => (
              <option key={author.id} value={author.id}>
                {author.name}
              </option>
            ))}
          </select>
          {errors.authorId && (
            <p className="mt-1 text-sm text-red-500">{errors.authorId}</p>
          )}
        </div>

        <div className="mb-4">
          <label htmlFor="publishedYear" className="block text-sm font-medium text-gray-700 mb-2">
            Published Year
          </label>
          <input
            type="number"
            id="publishedYear"
            value={formData.publishedYear || ''}
            onChange={(e) => setFormData({ ...formData, publishedYear: e.target.value ? Number(e.target.value) : undefined })}
            className={`w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.publishedYear ? 'border-red-500' : 'border-gray-300'
            }`}
            placeholder="e.g., 2024"
            min="1000"
            max={new Date().getFullYear() + 1}
          />
          {errors.publishedYear && (
            <p className="mt-1 text-sm text-red-500">{errors.publishedYear}</p>
          )}
        </div>

        <div className="mb-6">
          <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
            Description
          </label>
          <textarea
            id="description"
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={4}
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Enter book description (optional)"
          />
        </div>

        <div className="flex gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="flex-1 bg-blue-600 text-white px-6 py-2 rounded-md hover:bg-blue-700 transition-colors disabled:bg-blue-400 disabled:cursor-not-allowed"
          >
            {submitting ? 'Saving...' : book ? 'Update Book' : 'Add Book'}
          </button>
          <button
            type="button"
            onClick={onCancel}
            disabled={submitting}
            className="flex-1 bg-gray-300 text-gray-700 px-6 py-2 rounded-md hover:bg-gray-400 transition-colors disabled:cursor-not-allowed"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

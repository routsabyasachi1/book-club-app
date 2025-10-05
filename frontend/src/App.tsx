import { useState } from 'react';
import { Toaster } from 'react-hot-toast';
import AuthorsPage from './pages/AuthorsPage';
import BooksPage from './pages/BooksPage';

type Tab = 'books' | 'authors';

function App() {
  const [activeTab, setActiveTab] = useState<Tab>('books');

  return (
    <div className="min-h-screen bg-gray-50">
      <Toaster position="top-right" />

      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex">
              <div className="flex-shrink-0 flex items-center">
                <h1 className="text-2xl font-bold text-blue-600">Book Club</h1>
              </div>
              <div className="ml-6 flex space-x-8">
                <button
                  onClick={() => setActiveTab('books')}
                  className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                    activeTab === 'books'
                      ? 'border-blue-500 text-gray-900'
                      : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                  }`}
                >
                  Books
                </button>
                <button
                  onClick={() => setActiveTab('authors')}
                  className={`inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium ${
                    activeTab === 'authors'
                      ? 'border-blue-500 text-gray-900'
                      : 'border-transparent text-gray-500 hover:border-gray-300 hover:text-gray-700'
                  }`}
                >
                  Authors
                </button>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <main>
        {activeTab === 'books' && <BooksPage />}
        {activeTab === 'authors' && <AuthorsPage />}
      </main>
    </div>
  );
}

export default App;

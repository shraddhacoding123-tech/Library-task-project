import React, { useState, useEffect } from 'react';
import { Book } from '../../types';
import { bookService } from '../../services/bookService';
import { useAuth } from '../../context/AuthContext';
import BookCard from './BookCard';

const BookList: React.FC = () => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newBook, setNewBook] = useState({ title: '', author: '', publishedYear: new Date().getFullYear() });
  const { isAdmin } = useAuth();

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const data = await bookService.getAllBooks();
      setBooks(data);
      setError('');
    } catch (err: any) {
      setError('Failed to load books');
    } finally {
      setLoading(false);
    }
  };

  const handleAddBook = async () => {
    if (!newBook.title || !newBook.author) {
      setError('Title and author are required');
      return;
    }
    
    try {
      const book = await bookService.createBook(newBook);
      setBooks([...books, book]);
      setShowAddForm(false);
      setNewBook({ title: '', author: '', publishedYear: new Date().getFullYear() });
      setError('');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to add book');
    }
  };

  const handleUpdateBook = async (id: string, bookData: any) => {
    try {
      const updated = await bookService.updateBook(id, bookData);
      setBooks(books.map(book => book.id === id ? updated : book));
    } catch (err: any) {
      setError('Failed to update book');
    }
  };

  const handleDeleteBook = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await bookService.deleteBook(id);
        setBooks(books.filter(book => book.id !== id));
      } catch (err: any) {
        setError('Failed to delete book');
      }
    }
  };

  const handleStatusChange = async (id: string, status: 'available' | 'borrowed') => {
    try {
      const updated = await bookService.updateStatus(id, status);
      setBooks(books.map(book => book.id === id ? updated : book));
    } catch (err: any) {
      setError('Failed to update status');
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-64">Loading books...</div>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Books Collection</h1>
        {isAdmin && (
          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
          >
            {showAddForm ? 'Cancel' : '+ Add New Book'}
          </button>
        )}
      </div>

      {error && (
        <div className="mb-4 bg-red-100 text-red-700 p-3 rounded-lg">
          {error}
        </div>
      )}

      {showAddForm && isAdmin && (
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4">Add New Book</h2>
          <input
            type="text"
            placeholder="Title"
            value={newBook.title}
            onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
            className="w-full mb-3 px-3 py-2 border rounded"
          />
          <input
            type="text"
            placeholder="Author"
            value={newBook.author}
            onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
            className="w-full mb-3 px-3 py-2 border rounded"
          />
          <input
            type="number"
            placeholder="Published Year"
            value={newBook.publishedYear}
            onChange={(e) => setNewBook({ ...newBook, publishedYear: parseInt(e.target.value) })}
            className="w-full mb-3 px-3 py-2 border rounded"
          />
          <button
            onClick={handleAddBook}
            className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700"
          >
            Add Book
          </button>
        </div>
      )}

      {books.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No books available.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              isAdmin={isAdmin}
              onDelete={handleDeleteBook}
              onStatusChange={handleStatusChange}
              onUpdate={handleUpdateBook}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default BookList;
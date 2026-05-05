import React, { useState } from 'react';
import { Book } from '../../types';

interface BookCardProps {
  book: Book;
  isAdmin: boolean;
  onDelete: (id: string) => void;
  onStatusChange: (id: string, status: 'available' | 'borrowed') => void;
  onUpdate: (id: string, bookData: any) => void;
}

const BookCard: React.FC<BookCardProps> = ({ book, isAdmin, onDelete, onStatusChange, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(book.title);
  const [author, setAuthor] = useState(book.author);
  const [publishedYear, setPublishedYear] = useState(book.publishedYear);

  const handleUpdate = () => {
    onUpdate(book.id, { title, author, publishedYear });
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full mb-2 px-3 py-2 border rounded"
          placeholder="Title"
        />
        <input
          type="text"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          className="w-full mb-2 px-3 py-2 border rounded"
          placeholder="Author"
        />
        <input
          type="number"
          value={publishedYear}
          onChange={(e) => setPublishedYear(parseInt(e.target.value))}
          className="w-full mb-4 px-3 py-2 border rounded"
          placeholder="Year"
        />
        <div className="flex space-x-2">
          <button onClick={handleUpdate} className="flex-1 bg-green-500 text-white py-2 rounded">Save</button>
          <button onClick={() => setIsEditing(false)} className="flex-1 bg-gray-500 text-white py-2 rounded">Cancel</button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
      <h3 className="text-xl font-semibold mb-2">{book.title}</h3>
      <p className="text-gray-600 mb-1">by {book.author}</p>
      <p className="text-gray-500 text-sm mb-2">Published: {book.publishedYear}</p>
      
      <span className={`inline-block px-2 py-1 text-xs rounded-full mb-4 ${
        book.status === 'available' 
          ? 'bg-green-100 text-green-800' 
          : 'bg-red-100 text-red-800'
      }`}>
        {book.status}
      </span>
      
      <div className="flex space-x-2">
        <button
          onClick={() => onStatusChange(book.id, book.status === 'available' ? 'borrowed' : 'available')}
          className={`flex-1 py-2 rounded text-white ${
            book.status === 'available' 
              ? 'bg-yellow-500 hover:bg-yellow-600' 
              : 'bg-green-500 hover:bg-green-600'
          }`}
        >
          {book.status === 'available' ? 'Borrow' : 'Return'}
        </button>
        
        {isAdmin && (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="flex-1 bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(book.id)}
              className="flex-1 bg-red-500 text-white py-2 rounded hover:bg-red-600"
            >
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default BookCard;
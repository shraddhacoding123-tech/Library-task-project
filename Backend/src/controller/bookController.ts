import { Request, Response } from 'express';

// Define Book interface directly here
interface IBook {
  id: string;
  title: string;
  author: string;
  status: 'available' | 'borrowed';
  publishedYear: number;
  createdAt: Date;
  updatedAt: Date;
}

// Define AuthRequest interface
interface AuthRequest extends Request {
  user?: {
    id: string;
    username: string;
    role: string;
  };
}

// In-memory books array (temporary database)
const books: IBook[] = [
  {
    id: '1',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    status: 'available',
    publishedYear: 1925,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '2',
    title: '1984',
    author: 'George Orwell',
    status: 'borrowed',
    publishedYear: 1949,
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '3',
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    status: 'available',
    publishedYear: 1960,
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

export class BookController {
  // Get all books (authenticated users)
  static async getAllBooks(req: AuthRequest, res: Response) {
    try {
      res.json(books);
    } catch (error) {
      res.status(500).json({ message: 'Error fetching books' });
    }
  }

  // Create new book (admin only)
  static async createBook(req: AuthRequest, res: Response) {
    try {
      const { title, author, publishedYear } = req.body;

      // Validation
      if (!title || !author || !publishedYear) {
        return res.status(400).json({ message: 'Title, author, and published year are required' });
      }

      if (publishedYear < 0 || publishedYear > new Date().getFullYear()) {
        return res.status(400).json({ message: 'Invalid published year' });
      }

      const newBook: IBook = {
        id: Date.now().toString(),
        title: title,
        author: author,
        status: 'available',
        publishedYear: publishedYear,
        createdAt: new Date(),
        updatedAt: new Date()
      };
      
      books.push(newBook);
      res.status(201).json(newBook);
    } catch (error) {
      res.status(500).json({ message: 'Error creating book' });
    }
  }

  // Update book (admin only)
  static async updateBook(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const { title, author, publishedYear } = req.body;

      const bookIndex = books.findIndex(book => book.id === id);
      
      if (bookIndex === -1) {
        return res.status(404).json({ message: 'Book not found' });
      }

      books[bookIndex] = {
        ...books[bookIndex],
        title: title || books[bookIndex].title,
        author: author || books[bookIndex].author,
        publishedYear: publishedYear || books[bookIndex].publishedYear,
        updatedAt: new Date()
      };

      res.json(books[bookIndex]);
    } catch (error) {
      res.status(500).json({ message: 'Error updating book' });
    }
  }

  // Delete book (admin only)
  static async deleteBook(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const bookIndex = books.findIndex(book => book.id === id);

      if (bookIndex === -1) {
        return res.status(404).json({ message: 'Book not found' });
      }

      books.splice(bookIndex, 1);
      res.json({ message: 'Book deleted successfully' });
    } catch (error) {
      res.status(500).json({ message: 'Error deleting book' });
    }
  }

  // Update book status (borrow/return) - authenticated users
  static async updateBookStatus(req: AuthRequest, res: Response) {
    try {
      const { id } = req.params;
      const { status } = req.body;

      if (!status || (status !== 'available' && status !== 'borrowed')) {
        return res.status(400).json({ message: 'Invalid status. Must be "available" or "borrowed"' });
      }

      const bookIndex = books.findIndex(book => book.id === id);
      
      if (bookIndex === -1) {
        return res.status(404).json({ message: 'Book not found' });
      }

      books[bookIndex].status = status;
      books[bookIndex].updatedAt = new Date();

      res.json(books[bookIndex]);
    } catch (error) {
      res.status(500).json({ message: 'Error updating book status' });
    }
  }
}
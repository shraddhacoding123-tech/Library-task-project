import bcrypt from 'bcryptjs';

export interface IBook {
  id: string;
  title: string;
  author: string;
  status: 'available' | 'borrowed';
  publishedYear: number;
  createdAt: Date;
  updatedAt: Date;
}

// In-memory books array
const books: IBook[] = [];

// Add demo books
books.push(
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
);

export class BookModel {
  static async findAll(): Promise<IBook[]> {
    return books;
  }

  static async findById(id: string): Promise<IBook | undefined> {
    return books.find(book => book.id === id);
  }

  static async create(bookData: { title: string; author: string; publishedYear: number }): Promise<IBook> {
    const newBook: IBook = {
      id: Date.now().toString(),
      title: bookData.title,
      author: bookData.author,
      status: 'available',
      publishedYear: bookData.publishedYear,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    books.push(newBook);
    return newBook;
  }

  static async update(id: string, bookData: Partial<IBook>): Promise<IBook | null> {
    const index = books.findIndex(book => book.id === id);
    if (index === -1) return null;
    
    books[index] = { 
      ...books[index], 
      ...bookData, 
      updatedAt: new Date() 
    };
    return books[index];
  }

  static async delete(id: string): Promise<boolean> {
    const index = books.findIndex(book => book.id === id);
    if (index === -1) return false;
    
    books.splice(index, 1);
    return true;
  }

  static async updateStatus(id: string, status: 'available' | 'borrowed'): Promise<IBook | null> {
    const index = books.findIndex(book => book.id === id);
    if (index === -1) return null;
    
    books[index].status = status;
    books[index].updatedAt = new Date();
    return books[index];
  }
}
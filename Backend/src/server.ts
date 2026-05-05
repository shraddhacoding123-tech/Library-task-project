import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// ========== DATABASE ==========
const users: any[] = [];
const books: any[] = [];

// Add demo users
users.push(
  {
    id: '1',
    username: 'admin',
    password: bcrypt.hashSync('admin123', 10),
    role: 'admin'
  },
  {
    id: '2',
    username: 'user',
    password: bcrypt.hashSync('user123', 10),
    role: 'user'
  }
);

// Add demo books
books.push(
  { id: '1', title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', status: 'available', publishedYear: 1925 },
  { id: '2', title: '1984', author: 'George Orwell', status: 'borrowed', publishedYear: 1949 },
  { id: '3', title: 'To Kill a Mockingbird', author: 'Harper Lee', status: 'available', publishedYear: 1960 },
  { id: '4', title: 'Pride and Prejudice', author: 'Jane Austen', status: 'available', publishedYear: 1813 },
  { id: '5', title: 'The Catcher in the Rye', author: 'J.D. Salinger', status: 'borrowed', publishedYear: 1951 }
);

// ========== MIDDLEWARE ==========
const authenticateToken = (req: any, res: any, next: any) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Token required' });
  
  jwt.verify(token, 'secretkey', (err: any, user: any) => {
    if (err) return res.status(403).json({ message: 'Invalid token' });
    req.user = user;
    next();
  });
};

const requireAdmin = (req: any, res: any, next: any) => {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ message: 'Admin access required' });
  }
  next();
};

// ========== AUTH ROUTES ==========
app.post('/api/auth/register', async (req: any, res: any) => {
  try {
    const { username, password, role = 'user' } = req.body;
    
    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password required' });
    }
    
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters' });
    }
    
    const existingUser = users.find(u => u.username === username);
    if (existingUser) {
      return res.status(400).json({ message: 'Username already exists' });
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      id: Date.now().toString(),
      username,
      password: hashedPassword,
      role
    };
    users.push(newUser);
    
    const token = jwt.sign(
      { id: newUser.id, username: newUser.username, role: newUser.role },
      'secretkey',
      { expiresIn: '1h' }
    );
    
    res.status(201).json({ token, user: { id: newUser.id, username: newUser.username, role: newUser.role } });
  } catch (error) {
    res.status(500).json({ message: 'Error registering user' });
  }
});

app.post('/api/auth/login', async (req: any, res: any) => {
  try {
    const { username, password } = req.body;
    
    const user = users.find(u => u.username === username);
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    
    const token = jwt.sign(
      { id: user.id, username: user.username, role: user.role },
      'secretkey',
      { expiresIn: '1h' }
    );
    
    res.json({ token, user: { id: user.id, username: user.username, role: user.role } });
  } catch (error) {
    res.status(500).json({ message: 'Error logging in' });
  }
});

// ========== BOOK ROUTES ==========
app.get('/api/books', authenticateToken, (req: any, res: any) => {
  res.json(books);
});

app.post('/api/books', authenticateToken, requireAdmin, (req: any, res: any) => {
  const { title, author, publishedYear } = req.body;
  
  if (!title || !author || !publishedYear) {
    return res.status(400).json({ message: 'All fields required' });
  }
  
  const newBook = {
    id: Date.now().toString(),
    title,
    author,
    status: 'available',
    publishedYear
  };
  books.push(newBook);
  res.status(201).json(newBook);
});

app.put('/api/books/:id', authenticateToken, requireAdmin, (req: any, res: any) => {
  const { id } = req.params;
  const { title, author, publishedYear } = req.body;
  
  const index = books.findIndex((b: any) => b.id === id);
  if (index === -1) {
    return res.status(404).json({ message: 'Book not found' });
  }
  
  books[index] = { ...books[index], title, author, publishedYear };
  res.json(books[index]);
});

app.delete('/api/books/:id', authenticateToken, requireAdmin, (req: any, res: any) => {
  const { id } = req.params;
  const index = books.findIndex((b: any) => b.id === id);
  
  if (index === -1) {
    return res.status(404).json({ message: 'Book not found' });
  }
  
  books.splice(index, 1);
  res.json({ message: 'Book deleted successfully' });
});

app.patch('/api/books/:id/status', authenticateToken, (req: any, res: any) => {
  const { id } = req.params;
  const { status } = req.body;
  
  const book = books.find((b: any) => b.id === id);
  if (!book) {
    return res.status(404).json({ message: 'Book not found' });
  }
  
  book.status = status;
  res.json(book);
});

// ========== HEALTH CHECK ==========
app.get('/health', (req: any, res: any) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

// ========== START SERVER ==========
app.listen(PORT, () => {
  console.log('\n========================================');
  console.log('✅ BACKEND RUNNING SUCCESSFULLY!');
  console.log('========================================');
  console.log(`🚀 Server: http://localhost:${PORT}`);
  console.log(`📚 API: http://localhost:${PORT}/api`);
  console.log('\n🔑 DEMO LOGINS:');
  console.log('   Admin: username="admin", password="admin123"');
  console.log('   User:  username="user",  password="user123"');
  console.log('\n📖 API ENDPOINTS:');
  console.log('   POST   /api/auth/login      - Login');
  console.log('   POST   /api/auth/register   - Register');
  console.log('   GET    /api/books           - Get all books');
  console.log('   POST   /api/books           - Create book (admin)');
  console.log('   PUT    /api/books/:id       - Update book (admin)');
  console.log('   DELETE /api/books/:id       - Delete book (admin)');
  console.log('   PATCH  /api/books/:id/status - Update status');
  console.log('========================================\n');
});
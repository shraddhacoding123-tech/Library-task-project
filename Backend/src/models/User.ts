import bcrypt from 'bcryptjs';

// Define the User interface directly in this file
export interface IUser {
  id: string;
  username: string;
  password: string;
  role: 'admin' | 'user';
  createdAt: Date;
  updatedAt: Date;
}

// This will be our in-memory storage
const users: IUser[] = [];

// Add demo users
const adminPassword = bcrypt.hashSync('admin123', 10);
const userPassword = bcrypt.hashSync('user123', 10);

users.push(
  {
    id: '1',
    username: 'admin',
    password: adminPassword,
    role: 'admin',
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: '2',
    username: 'user',
    password: userPassword,
    role: 'user',
    createdAt: new Date(),
    updatedAt: new Date()
  }
);

export class UserModel {
  // Find user by username
  static async findByUsername(username: string): Promise<IUser | undefined> {
    return users.find(user => user.username === username);
  }

  // Find user by ID
  static async findById(id: string): Promise<IUser | undefined> {
    return users.find(user => user.id === id);
  }

  // Create new user
  static async create(userData: { username: string; password: string; role: string }): Promise<IUser> {
    const hashedPassword = await bcrypt.hash(userData.password, 10);
    const newUser: IUser = {
      id: Date.now().toString(),
      username: userData.username,
      password: hashedPassword,
      role: userData.role as 'admin' | 'user',
      createdAt: new Date(),
      updatedAt: new Date()
    };
    users.push(newUser);
    return newUser;
  }

  // Validate password
  static async validatePassword(password: string, hashedPassword: string): Promise<boolean> {
    return bcrypt.compare(password, hashedPassword);
  }

  // Get all users (for testing)
  static async getAllUsers(): Promise<IUser[]> {
    return users;
  }
}
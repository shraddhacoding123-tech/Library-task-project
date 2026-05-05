import { IUser } from '../types';
import bcrypt from 'bcryptjs';

export const users: IUser[] = [];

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
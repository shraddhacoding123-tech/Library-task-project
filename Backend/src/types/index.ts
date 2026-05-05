export interface IUser {
  id: string;
  username: string;
  password: string;
  role: 'admin' | 'user';
  createdAt: Date;
  updatedAt: Date;
}

export interface IBook {
  id: string;
  title: string;
  author: string;
  status: 'available' | 'borrowed';
  publishedYear: number;
  createdAt: Date;
  updatedAt: Date;
}
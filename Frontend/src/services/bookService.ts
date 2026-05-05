import api from './api';

export const bookService = {
  async getAllBooks() {
    const response = await api.get('/books');
    return response.data;
  },

  async createBook(bookData: { title: string; author: string; publishedYear: number }) {
    const response = await api.post('/books', bookData);
    return response.data;
  },

  async updateBook(id: string, bookData: { title: string; author: string; publishedYear: number }) {
    const response = await api.put(`/books/${id}`, bookData);
    return response.data;
  },

  async deleteBook(id: string) {
    await api.delete(`/books/${id}`);
  },

  async updateStatus(id: string, status: 'available' | 'borrowed') {
    const response = await api.patch(`/books/${id}/status`, { status });
    return response.data;
  }
};
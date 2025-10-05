import axios from 'axios';
import {
  Author,
  Book,
  CreateAuthorInput,
  UpdateAuthorInput,
  CreateBookInput,
  UpdateBookInput,
} from '../types';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Authors API
export const authorsApi = {
  getAll: async (): Promise<Author[]> => {
    const response = await api.get<Author[]>('/authors');
    return response.data;
  },

  getById: async (id: number): Promise<Author> => {
    const response = await api.get<Author>(`/authors/${id}`);
    return response.data;
  },

  create: async (data: CreateAuthorInput): Promise<Author> => {
    const response = await api.post<Author>('/authors', data);
    return response.data;
  },

  update: async (id: number, data: UpdateAuthorInput): Promise<Author> => {
    const response = await api.put<Author>(`/authors/${id}`, data);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/authors/${id}`);
  },
};

// Books API
export const booksApi = {
  getAll: async (): Promise<Book[]> => {
    const response = await api.get<Book[]>('/books');
    return response.data;
  },

  getById: async (id: number): Promise<Book> => {
    const response = await api.get<Book>(`/books/${id}`);
    return response.data;
  },

  create: async (data: CreateBookInput): Promise<Book> => {
    const response = await api.post<Book>('/books', data);
    return response.data;
  },

  update: async (id: number, data: UpdateBookInput): Promise<Book> => {
    const response = await api.put<Book>(`/books/${id}`, data);
    return response.data;
  },

  delete: async (id: number): Promise<void> => {
    await api.delete(`/books/${id}`);
  },
};

export default api;

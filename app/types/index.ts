export interface User {
  _id: string;
  email: string;
  role: 'cliente' | 'barbero';
  createdAt: Date;
}

export interface Person {
  _id: string;
  userId: string;
  firstName: string;
  lastName: string;
  phone: string;
  createdAt: Date;
}

export interface AuthResponse {
  message: string;
  user: User & { person?: Person };
  token: string;
}

export interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone: string;
  role: 'cliente' | 'barbero';
}

export interface LoginData {
  email: string;
  password: string;
}

export interface ApiResponse<T = unknown> {
  message?: string;
  error?: string;
  data?: T;
}

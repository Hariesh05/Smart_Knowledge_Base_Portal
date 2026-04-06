
export enum UserRole {
  ADMIN = 'admin',
  USER = 'user'
}

export interface User {
  id: number | string;
  name: string;
  email: string;
  google_id?: string;
  role: UserRole;
  created_at: string;
}

export interface Category {
  id: number | string;
  category_name: string;
}

export interface Article {
  id: number | string;
  title: string;
  content: string;
  category_id: number | string;
  user_id: number | string;
  created_at: string;
  author_name?: string;
  category_name?: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

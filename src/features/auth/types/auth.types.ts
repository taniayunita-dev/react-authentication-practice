// Data user yang aman digunakan UI
export interface User {
  id: string;
  username: string;
  email: string;
};

// Data user yang disimpan oleh fake database
export interface UserRecord extends User {
  password: string;
};

export type LoginCredentials = Omit<UserRecord , "id" | "username">

export interface RegisterCredentials {
  username: string;
  email: string;
  password: string;
};

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (credentials: RegisterCredentials) => Promise<void>;
  logout: () => Promise<void>;
};

export interface AuthState {
  isLoading: boolean;
  error: string | null;
  user: User | null;
}



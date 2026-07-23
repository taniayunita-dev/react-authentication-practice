import type { User, UserRecord, LoginCredentials, RegisterCredentials } from '../types/auth.types';

// Simulasi database pengguna
const fakeUser: UserRecord[] = [
  {
    id: '1',
    username: 'john_doe',
    email: 'john_doe@fakemail.com',
    password: 'password123',
  },
]
export const login = async (credentials: LoginCredentials): Promise<User> => {
  const user = fakeUser.find(
    (user) =>
      user.username === credentials.username &&
      user.password === credentials.password
  );

  if (!user) {
    throw new Error('Invalid username or password');
  }

  return user;
}

export const register = async (credentials: RegisterCredentials): Promise<User> => {
  const existingUser = fakeUser.find(
    (user) =>
      user.username === credentials.username ||
      user.email === credentials.email
  );

  if (existingUser) {
    throw new Error('Username or email already exists');
  }

  const newUser: UserRecord = {
    id: (fakeUser.length + 1).toString(),
    username: credentials.username,
    email: credentials.email,
    password: credentials.password,
  };

  fakeUser.push(newUser);

  return newUser;
}

export const logout = async (): Promise<void> => {
  // Simulasi logout, tidak ada tindakan yang diperlukan untuk fake auth
}
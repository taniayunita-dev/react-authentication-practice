import type { User, UserRecord, LoginCredentials, RegisterCredentials } from '../types/auth.types';


const DB_KEY = 'fake_user_db';
const DELAY = 100 //simulasi network latency


const getListDataUserDB = () : UserRecord[] => {
  const raw = localStorage.getItem(DB_KEY)
  return raw ? JSON.parse(raw) : []

}

//save users to local storage
 const saveUserDB = (users: UserRecord[]) => {
    localStorage.setItem(DB_KEY, JSON.stringify(users))
}

const delay =  <T>(value: T) : Promise<T> => {
  return new Promise((resolve) => setTimeout(() => resolve(value), DELAY))

}


export const login = async (payload: LoginCredentials): Promise<User> => {
  //retrieve data user from DB
  const users = getListDataUserDB()

  const foundUser = users.find(user => user.email === payload.email && user.password === payload.password)
  await delay(null)

  if (!foundUser) {
    throw new Error('Invalid email or password');
  }

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const {password, ...safeUser} = foundUser

  return safeUser;
}

export const register = async (payload: RegisterCredentials): Promise<User> => {
  //retrieve data user
  const users = getListDataUserDB()

  const isUserExsist = users.find(user => user.email === payload.email)

  if (isUserExsist) {
    await delay(null)
    throw new Error('Username or email already exists');
  }

  const newUser: UserRecord = {
    id: crypto.randomUUID(),
    username: payload.username,
    email: payload.email,
    password: payload.password, // ⚠️ hanya untuk simulasi, JANGAN pernah begini di real app
  };

  saveUserDB([...users, newUser])

  return newUser;
}

export const logout = async (): Promise<void> => {
  // Simulasi logout, tidak ada tindakan yang diperlukan untuk fake auth
}

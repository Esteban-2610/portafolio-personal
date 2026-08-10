import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
}

interface StoredUser extends User {
  passwordHash: string;
}

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  register: (name: string, email: string, password: string) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const USERS_KEY = 'portfolio_users_v1';
const SESSION_KEY = 'portfolio_session_v1';

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// NOTE: This hashing is intentionally simple (browser-only demo, no backend).
// It exists so raw passwords are never stored verbatim in localStorage, but it
// is NOT cryptographically secure. A production build should replace this
// entire module with real calls to an authenticated backend (bcrypt/argon2
// server-side hashing, HTTP-only session cookies or short-lived JWTs, etc).
async function hashPassword(password: string): Promise<string> {
  const enc = new TextEncoder().encode(password);
  const digest = await crypto.subtle.digest('SHA-256', enc);
  return Array.from(new Uint8Array(digest)).map((b) => b.toString(16).padStart(2, '0')).join('');
}

function readUsers(): StoredUser[] {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeUsers(users: StoredUser[]) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const raw = localStorage.getItem(SESSION_KEY);
    if (raw) {
      try {
        setUser(JSON.parse(raw));
      } catch {
        /* ignore corrupt session */
      }
    }
    setLoading(false);
  }, []);

  async function register(name: string, email: string, password: string) {
    const users = readUsers();
    const normalizedEmail = email.trim().toLowerCase();
    if (users.some((u) => u.email === normalizedEmail)) {
      throw new Error('Ya existe una cuenta registrada con ese correo.');
    }
    const passwordHash = await hashPassword(password);
    const newUser: StoredUser = {
      id: crypto.randomUUID(),
      name: name.trim(),
      email: normalizedEmail,
      passwordHash,
    };
    writeUsers([...users, newUser]);
    const publicUser: User = { id: newUser.id, name: newUser.name, email: newUser.email };
    localStorage.setItem(SESSION_KEY, JSON.stringify(publicUser));
    setUser(publicUser);
  }

  async function login(email: string, password: string) {
    const users = readUsers();
    const normalizedEmail = email.trim().toLowerCase();
    const found = users.find((u) => u.email === normalizedEmail);
    if (!found) throw new Error('No existe una cuenta con ese correo.');
    const passwordHash = await hashPassword(password);
    if (found.passwordHash !== passwordHash) {
      throw new Error('Contraseña incorrecta.');
    }
    const publicUser: User = { id: found.id, name: found.name, email: found.email };
    localStorage.setItem(SESSION_KEY, JSON.stringify(publicUser));
    setUser(publicUser);
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, loading, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth debe usarse dentro de <AuthProvider>');
  return ctx;
}

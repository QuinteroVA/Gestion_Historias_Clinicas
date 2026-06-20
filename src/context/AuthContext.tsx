import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { AppUser, Role } from "../types";
import { loadFromStorage, saveToStorage } from "../data/storage";
import { SEED_USERS } from "../data/seed";

const USERS_KEY = "hc_users";
const SESSION_KEY = "hc_session";

interface SessionUser {
  username: string;
  role: Role;
}

interface AuthContextValue {
  currentUser: SessionUser | null;
  users: AppUser[];
  login: (username: string, password: string) => boolean;
  logout: () => void;
  addUser: (username: string, password: string) => { ok: boolean; error?: string };
  removeUser: (username: string) => void;
  updateAdminCredentials: (newUsername: string, newPassword: string) => { ok: boolean; error?: string };
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<AppUser[]>(() => loadFromStorage(USERS_KEY, SEED_USERS));
  const [currentUser, setCurrentUser] = useState<SessionUser | null>(() =>
    loadFromStorage<SessionUser | null>(SESSION_KEY, null)
  );

  const persistUsers = useCallback((next: AppUser[]) => {
    setUsers(next);
    saveToStorage(USERS_KEY, next);
  }, []);

  const login = useCallback(
    (username: string, password: string) => {
      const found = users.find((u) => u.username === username && u.password === password);
      if (!found) return false;
      const session: SessionUser = { username: found.username, role: found.role };
      setCurrentUser(session);
      saveToStorage(SESSION_KEY, session);
      return true;
    },
    [users]
  );

  const logout = useCallback(() => {
    setCurrentUser(null);
    saveToStorage(SESSION_KEY, null);
  }, []);

  const addUser = useCallback(
    (username: string, password: string) => {
      if (!username.trim() || !password.trim()) {
        return { ok: false, error: "El usuario y la contraseña son obligatorios." };
      }
      if (users.some((u) => u.username.toLowerCase() === username.trim().toLowerCase())) {
        return { ok: false, error: "Ya existe un usuario con ese nombre." };
      }
      const next: AppUser[] = [...users, { username: username.trim(), password, role: "usuario" }];
      persistUsers(next);
      return { ok: true };
    },
    [users, persistUsers]
  );

  const removeUser = useCallback(
    (username: string) => {
      persistUsers(users.filter((u) => u.username !== username));
    },
    [users, persistUsers]
  );

  const updateAdminCredentials = useCallback(
    (newUsername: string, newPassword: string) => {
      if (!newUsername.trim() || !newPassword.trim()) {
        return { ok: false, error: "Ingresa el nuevo usuario y la nueva contraseña." };
      }
      const next = users.map((u) =>
        u.role === "admin" ? { ...u, username: newUsername.trim(), password: newPassword } : u
      );
      persistUsers(next);
      if (currentUser?.role === "admin") {
        const session: SessionUser = { username: newUsername.trim(), role: "admin" };
        setCurrentUser(session);
        saveToStorage(SESSION_KEY, session);
      }
      return { ok: true };
    },
    [users, persistUsers, currentUser]
  );

  const value = useMemo(
    () => ({ currentUser, users, login, logout, addUser, removeUser, updateAdminCredentials }),
    [currentUser, users, login, logout, addUser, removeUser, updateAdminCredentials]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components -- hook intencionalmente junto a su provider
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth debe usarse dentro de AuthProvider");
  return ctx;
}
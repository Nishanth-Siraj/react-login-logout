import { createContext, useContext, useState, useCallback } from "react";
import {
  saveAuth,
  clearAuth,
  getUser,
  getToken,
  isAuthenticated,
  createToken,
} from "../utils/auth";
import api from "../utils/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => (isAuthenticated() ? getUser() : null));
  const [token, setToken] = useState(() => (isAuthenticated() ? getToken() : null));

  const login = useCallback(async (email, password) => {
    // Fetch users from json-server
    const res = await api.get("/users");
    const found = res.data.find(
      (u) => u.email === email && u.password === password
    );
    if (!found) throw new Error("Invalid email or password");

    const { password: _pw, ...safeUser } = found;
    const jwt = createToken(safeUser);
    saveAuth(jwt, safeUser);
    setUser(safeUser);
    setToken(jwt);
    return safeUser;
  }, []);

  const logout = useCallback(() => {
    clearAuth();
    setUser(null);
    setToken(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isAuth: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}

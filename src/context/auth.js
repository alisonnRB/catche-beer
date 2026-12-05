"use client";

// Autenticação simulada: tudo fica apenas no localStorage deste navegador.
import { createContext, useContext, useEffect, useState } from "react";

const USER_KEY = "cb:user";
const SESSION_KEY = "cb:session";
const AuthContext = createContext(null);

export const demoUser = {
  phone: "11 900000000",
  nome: "Visitante Demo",
  endereco: "Rua Exemplo",
  number: "123",
  complemento: "Apto 45",
};

const read = () => {
  try {
    return JSON.parse(localStorage.getItem(USER_KEY));
  } catch {
    return null;
  }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    if (localStorage.getItem(SESSION_KEY)) setUser(read());
  }, []);

  const startSession = (data) => {
    localStorage.setItem(SESSION_KEY, "1");
    setUser(data);
  };

  const register = (data) => {
    localStorage.setItem(USER_KEY, JSON.stringify(data));
    startSession(data);
  };

  const login = (phone) => {
    const stored = read();
    if (stored?.phone !== phone) return false;
    startSession(stored);
    return true;
  };

  const logout = () => {
    localStorage.removeItem(SESSION_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, register, login, logout, loginDemo: () => register(demoUser) }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);

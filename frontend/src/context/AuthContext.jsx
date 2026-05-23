import React, { createContext, useContext, useMemo, useState } from 'react';
import { api } from '../api/client.js';

const AuthContext = createContext(null);

function readSavedUser() {
  try {
    const saved = localStorage.getItem('spice-user');
    return saved ? JSON.parse(saved) : null;
  } catch (_error) {
    localStorage.removeItem('spice-user');
    localStorage.removeItem('spice-token');
    return null;
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem('spice-token'));
  const [user, setUser] = useState(readSavedUser);

  async function login(payload) {
    const { data } = await api.post('/auth/login', payload);
    localStorage.setItem('spice-token', data.token);
    localStorage.setItem('spice-user', JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
    return data.user;
  }

  async function signup(payload) {
    const { data } = await api.post('/auth/signup', payload);
    localStorage.setItem('spice-token', data.token);
    localStorage.setItem('spice-user', JSON.stringify(data.user));
    setToken(data.token);
    setUser(data.user);
    return data.user;
  }

  function logout() {
    localStorage.removeItem('spice-token');
    localStorage.removeItem('spice-user');
    setToken(null);
    setUser(null);
  }

  const value = useMemo(() => ({ token, user, login, signup, logout, isAdmin: user?.role === 'admin' }), [token, user]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}

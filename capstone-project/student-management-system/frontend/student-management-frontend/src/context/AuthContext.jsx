import { createContext, useContext, useState } from 'react';
import { login as apiLogin, register as apiRegister, enterDemoMode, setDemo } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('sms_user')); } catch { return null; }
  });
  const persist = (data) => {
    const u = { username: data.username, email: data.email, role: data.role, demo: !!data.demo };
    localStorage.setItem('sms_token', data.token);
    localStorage.setItem('sms_user', JSON.stringify(u));
    setUser(u);
    return u;
  };
  const login = async (username, password) => persist(await apiLogin(username, password));
  const register = async (payload) => persist(await apiRegister(payload));
  const demoLogin = () => persist(enterDemoMode());
  const logout = () => {
    localStorage.removeItem('sms_token');
    localStorage.removeItem('sms_user');
    setDemo(false);
    setUser(null);
  };
  const canWrite = user && user.role !== 'STUDENT';
  const canDelete = user && user.role === 'ADMIN';
  return (
    <AuthContext.Provider value={{ user, login, register, demoLogin, logout, canWrite, canDelete }}>
      {children}
    </AuthContext.Provider>
  );
}
export const useAuth = () => useContext(AuthContext);

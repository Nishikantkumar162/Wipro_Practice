import { createContext, useContext, useState } from 'react';
// Context API exercise: global auth state without prop drilling.
const AuthContext = createContext(null);
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => localStorage.getItem('demoUser') || null);
  const login = (name) => { setUser(name); localStorage.setItem('demoUser', name); };
  const logout = () => { setUser(null); localStorage.removeItem('demoUser'); };
  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
}
export const useAuth = () => useContext(AuthContext);

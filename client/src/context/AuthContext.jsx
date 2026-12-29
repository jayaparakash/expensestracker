import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { authAPI, TOKEN_KEY } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  // true while we check a saved token on first load (prevents a flash of the login page)
  const [loading, setLoading] = useState(true);

  // On app start: if a token exists, ask the API who we are
  useEffect(() => {
    const loadUser = async () => {
      try {
        if (localStorage.getItem(TOKEN_KEY)) {
          const data = await authAPI.me();
          setUser(data.user);
        }
      } catch {
        localStorage.removeItem(TOKEN_KEY);
      } finally {
        setLoading(false);
      }
    };
    loadUser();
  }, []);

  // The Axios interceptor fires this when the API returns 401
  useEffect(() => {
    const handleLogout = () => setUser(null);
    window.addEventListener('auth:logout', handleLogout);
    return () => window.removeEventListener('auth:logout', handleLogout);
  }, []);

  const saveSession = (data) => {
    localStorage.setItem(TOKEN_KEY, data.token);
    setUser(data.user);
  };

  const login = useCallback(async (credentials) => saveSession(await authAPI.login(credentials)), []);
  const register = useCallback(async (details) => saveSession(await authAPI.register(details)), []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ user, loading, login, register, logout, setUser }),
    [user, loading, login, register, logout]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);

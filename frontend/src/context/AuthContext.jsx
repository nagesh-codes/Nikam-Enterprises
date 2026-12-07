import { createContext, useContext, useEffect, useState } from 'react';
import api from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('ne_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(Boolean(localStorage.getItem('ne_token')));

  useEffect(() => {
    const token = localStorage.getItem('ne_token');
    if (!token) {
      setLoading(false);
      return;
    }
    api
      .get('/auth/me')
      .then((res) => {
        setUser(res.data);
        localStorage.setItem('ne_user', JSON.stringify(res.data));
      })
      .catch(() => {
        localStorage.removeItem('ne_token');
        localStorage.removeItem('ne_user');
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, []);

  const saveAuth = (data) => {
    localStorage.setItem('ne_token', data.token);
    localStorage.setItem('ne_user', JSON.stringify(data.user));
    setUser(data.user);
    return data.user;
  };

  const login = async (email, password) => {
    const res = await api.post('/auth/login', { email, password });
    return saveAuth(res.data);
  };

  const register = async (payload) => {
    const res = await api.post('/auth/register', payload);
    return saveAuth(res.data);
  };

  const updateUser = (updated) => {
    setUser(updated);
    localStorage.setItem('ne_user', JSON.stringify(updated));
  };

  const logout = () => {
    localStorage.removeItem('ne_token');
    localStorage.removeItem('ne_user');
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === 'ADMIN',
        login,
        register,
        updateUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

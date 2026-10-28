import React, { createContext, useContext, useState, useEffect } from 'react';
import { api, authService } from '../api/client';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('gdfa_auth_token');
    if (token) {
      api.setToken(token);
      authService.getMe()
        .then((userData) => {
          setUser(userData);
        })
        .catch(() => {
          api.setToken(null);
          setUser(null);
        })
        .finally(() => {
          setLoading(false);
        });
    } else {
      setLoading(false);
    }
  }, []);

  const login = async (email, password) => {
    const data = await authService.login(email, password);
    api.setToken(data.token);
    setUser(data.user);
    return data.user;
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (e) {
      // ignore
    } finally {
      api.setToken(null);
      setUser(null);
    }
  };

  const value = {
    user,
    loading,
    isAuthenticated: !!user,
    isSuperAdmin: user?.role === 'SUPER_ADMIN',
    canManageContent: user?.role === 'SUPER_ADMIN' || user?.role === 'CONTENT_EDITOR',
    canManageCompetitions: user?.role === 'SUPER_ADMIN' || user?.role === 'COMPETITION_MANAGER',
    canManageCommittee: user?.role === 'SUPER_ADMIN' || user?.role === 'COMMITTEE_MANAGER',
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};


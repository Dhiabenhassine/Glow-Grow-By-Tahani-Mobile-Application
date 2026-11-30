import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Platform } from 'react-native';
import * as SecureStore from 'expo-secure-store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { api, setAuthToken, setUnauthorizedHandler } from '../lib/api';

const TOKEN_KEY = 'auth_token';
const AuthContext = createContext(null);

// SecureStore (Keychain / Keystore) on phones; it does not exist on web, so fall back there.
const tokenStore = {
  get: () => (Platform.OS === 'web' ? AsyncStorage.getItem(TOKEN_KEY) : SecureStore.getItemAsync(TOKEN_KEY)),
  set: (v) => (Platform.OS === 'web' ? AsyncStorage.setItem(TOKEN_KEY, v) : SecureStore.setItemAsync(TOKEN_KEY, v)),
  clear: () => (Platform.OS === 'web' ? AsyncStorage.removeItem(TOKEN_KEY) : SecureStore.deleteItemAsync(TOKEN_KEY)),
};

export function AuthProvider({ children }) {
  const [token, setToken] = useState(null);
  const [user, setUser] = useState(null);
  const [restoring, setRestoring] = useState(true);

  const logout = useCallback(async () => {
    setAuthToken(null);
    setToken(null);
    setUser(null);
    await tokenStore.clear().catch(() => {});
  }, []);

  const saveSession = useCallback(async (data) => {
    if (!data?.token) throw new Error('No token returned');
    setAuthToken(data.token);
    setToken(data.token);
    setUser({ id: data.id, email: data.email, name: data.name, role: data.role });
    await tokenStore.set(data.token);
  }, []);

  // Restore a saved login when the app starts.
  useEffect(() => {
    setUnauthorizedHandler(() => {
      logout();
    });
    (async () => {
      try {
        const saved = await tokenStore.get();
        if (saved) {
          setAuthToken(saved);
          setToken(saved);
          const me = await api('/users/me', { auth: true });
          setUser(me?.user ?? null);
        }
      } catch {
        // expired or offline: the 401 handler logs out; offline keeps the token for later
      } finally {
        setRestoring(false);
      }
    })();
  }, [logout]);

  const login = useCallback(
    async (email, password) => {
      const data = await api('/auth/login', { method: 'POST', body: { email: email.trim(), password } });
      await saveSession(data);
    },
    [saveSession]
  );

  const register = useCallback(
    async (name, email, password) => {
      const data = await api('/auth/register', {
        method: 'POST',
        body: { name: name.trim(), email: email.trim(), password },
      });
      await saveSession(data);
    },
    [saveSession]
  );

  const forgotPassword = useCallback(
    (email) => api('/auth/forgot-password', { method: 'POST', body: { email: email.trim() } }),
    []
  );

  const value = useMemo(
    () => ({ token, user, isLoggedIn: !!token, restoring, login, register, logout, forgotPassword, setUser }),
    [token, user, restoring, login, register, logout, forgotPassword]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}

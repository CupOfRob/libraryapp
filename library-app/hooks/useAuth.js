import { useState, useEffect, createContext, useContext } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import { BASE_URL } from '../config';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user,      setUser]      = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const token = await AsyncStorage.getItem('auth_token');
        if (token) {
          axios.defaults.headers.common['Authorization']          = `Bearer ${token}`;
          axios.defaults.headers.common['bypass-tunnel-reminder'] = 'true';
          const { data } = await axios.get(`${BASE_URL}/api/me`);
          setUser(data);
        }
      } catch {
        await AsyncStorage.removeItem('auth_token');
      } finally {
        setIsLoading(false);
      }
    })();
  }, []);

  const applySession = async ({ token, user: sessionUser }) => {
    await AsyncStorage.setItem('auth_token', token);
    axios.defaults.headers.common['Authorization']          = `Bearer ${token}`;
    axios.defaults.headers.common['bypass-tunnel-reminder'] = 'true';
    setUser(sessionUser);
  };

  const login = async (email, password) => {
    const { data } = await axios.post(
      `${BASE_URL}/api/login`,
      { email, password },
      { headers: {
          'Content-Type':           'application/json',
          'bypass-tunnel-reminder': 'true',
      }}
    );
    await applySession(data);
  };

  const logout = async () => {
    try {
      await axios.post(`${BASE_URL}/api/logout`);
    } finally {
      await AsyncStorage.removeItem('auth_token');
      delete axios.defaults.headers.common['Authorization'];
      setUser(null);
    }
  };

  const updateUser = (newData) => {
    setUser(prev => ({ ...prev, ...newData }));
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout, updateUser, applySession }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
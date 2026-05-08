import React, { createContext, useState, useContext, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AuthContext = createContext({});

const USER_STORAGE_KEY = '@jot_user';

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // true while checking stored session

  // On mount: try to restore session from AsyncStorage
  useEffect(() => {
    const restoreSession = async () => {
      try {
        const storedUser = await AsyncStorage.getItem(USER_STORAGE_KEY);
        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (e) {
        console.error('Session restore error:', e);
      } finally {
        setLoading(false);
      }
    };
    restoreSession();
  }, []);

  // Mock Login — saves session to AsyncStorage on success
  const login = async (email, password) => {
    setLoading(true);
    return new Promise((resolve, reject) => {
      setTimeout(async () => {
        if (!email.includes('@')) {
          setLoading(false);
          reject(new Error('Invalid email format.'));
          return;
        }
        const userData = { id: '1', email, name: 'User' };
        try {
          await AsyncStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userData));
          setUser(userData);
        } catch (e) {
          console.error('Session save error:', e);
        }
        setLoading(false);
        resolve();
      }, 1000);
    });
  };

  // Mock Signup
  const signup = async (email, password) => {
    setLoading(true);
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        setLoading(false);
        if (!email.includes('@')) {
          reject(new Error('Invalid email format.'));
          return;
        }
        resolve();
      }, 1000);
    });
  };

  // Mock OTP Verification — saves session to AsyncStorage on success
  const verifyOTP = async (otp, email) => {
    setLoading(true);
    return new Promise((resolve, reject) => {
      setTimeout(async () => {
        if (otp === '0000') {
          setLoading(false);
          reject(new Error('Invalid verification code.'));
          return;
        }
        const userData = { id: '1', email, name: 'New User' };
        try {
          await AsyncStorage.setItem(USER_STORAGE_KEY, JSON.stringify(userData));
          setUser(userData);
        } catch (e) {
          console.error('Session save error:', e);
        }
        setLoading(false);
        resolve();
      }, 1000);
    });
  };

  // Logout — clears session from AsyncStorage
  const logout = async () => {
    try {
      await AsyncStorage.removeItem(USER_STORAGE_KEY);
    } catch (e) {
      console.error('Session clear error:', e);
    }
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, verifyOTP, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);

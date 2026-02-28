import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, authService } from '../services/authService';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, password: string) => Promise<void>;
  socialLogin: (provider: 'google' | 'facebook') => Promise<void>;
  completeSocialLogin: (user: User) => void;
  updateProfile: (updates: Partial<Omit<User, 'id' | 'email'>>) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    setUser(currentUser);
    setIsLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    const user = await authService.login(email, password);
    setUser(user);
  };

  const signup = async (email: string, password: string) => {
    const user = await authService.signup(email, password);
    setUser(user);
  };

  const socialLogin = async (provider: 'google' | 'facebook') => {
    const user = await authService.socialLogin(provider);
    setUser(user);
  };

  const completeSocialLogin = (userData: User) => {
    const user = authService.completeSocialLogin(userData);
    setUser(user);
  };

  const updateProfile = async (updates: Partial<Omit<User, 'id' | 'email'>>) => {
    const user = await authService.updateProfile(updates);
    setUser(user);
  };

  const logout = () => {
    authService.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, socialLogin, completeSocialLogin, updateProfile, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

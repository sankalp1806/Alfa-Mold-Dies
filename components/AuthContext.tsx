'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  companyName?: string;
  gstin?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthModalOpen: boolean;
  authModalMode: 'login' | 'signup';
  setAuthModalMode: (mode: 'login' | 'signup') => void;
  openAuthModal: (mode?: 'login' | 'signup', onAuthSuccess?: () => void) => void;
  closeAuthModal: () => void;
  login: (emailOrPhone: string, password?: string) => Promise<boolean>;
  signup: (userData: {
    name: string;
    email: string;
    phone: string;
    companyName?: string;
    gstin?: string;
    password?: string;
  }) => Promise<boolean>;
  logout: () => void;
  requireAuthForAction: (action: () => void) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup'>('login');
  const [pendingCallback, setPendingCallback] = useState<(() => void) | null>(null);

  // Load saved user from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('alfamold_auth_user');
      if (saved) {
        setUser(JSON.parse(saved));
      }
    } catch {
      // ignore
    }
  }, []);

  const openAuthModal = (mode: 'login' | 'signup' = 'login', onAuthSuccess?: () => void) => {
    setAuthModalMode(mode);
    if (onAuthSuccess) {
      setPendingCallback(() => onAuthSuccess);
    } else {
      setPendingCallback(null);
    }
    setIsAuthModalOpen(true);
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
    setPendingCallback(null);
  };

  const executePendingAction = () => {
    if (pendingCallback) {
      const callback = pendingCallback;
      setPendingCallback(null);
      setTimeout(() => callback(), 100);
    }
  };

  const login = async (emailOrPhone: string, _password?: string): Promise<boolean> => {
    const isEmail = emailOrPhone.includes('@');
    const newUser: User = {
      id: `usr_${Date.now()}`,
      name: isEmail ? emailOrPhone.split('@')[0] : 'Customer',
      email: isEmail ? emailOrPhone : 'customer@mktooling.com',
      phone: !isEmail ? emailOrPhone : '+91 9654592803',
      companyName: 'Manufacturing Partner',
    };

    setUser(newUser);
    try {
      localStorage.setItem('alfamold_auth_user', JSON.stringify(newUser));
    } catch {
      // ignore
    }

    setIsAuthModalOpen(false);
    executePendingAction();
    return true;
  };

  const signup = async (userData: {
    name: string;
    email: string;
    phone: string;
    companyName?: string;
    gstin?: string;
    password?: string;
  }): Promise<boolean> => {
    const newUser: User = {
      id: `usr_${Date.now()}`,
      name: userData.name,
      email: userData.email,
      phone: userData.phone,
      companyName: userData.companyName || '',
      gstin: userData.gstin || '',
    };

    setUser(newUser);
    try {
      localStorage.setItem('alfamold_auth_user', JSON.stringify(newUser));
    } catch {
      // ignore
    }

    setIsAuthModalOpen(false);
    executePendingAction();
    return true;
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem('alfamold_auth_user');
    } catch {
      // ignore
    }
  };

  // Only gates purchasing actions, allowing unrestricted browsing!
  const requireAuthForAction = (action: () => void) => {
    if (user) {
      action();
    } else {
      openAuthModal('login', action);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthModalOpen,
        authModalMode,
        setAuthModalMode,
        openAuthModal,
        closeAuthModal,
        login,
        signup,
        logout,
        requireAuthForAction,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

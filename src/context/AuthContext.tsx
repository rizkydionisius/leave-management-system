'use client';

import React, { createContext, useContext, useState } from 'react';
import { User, Role } from '@/types';
import { MOCK_USERS } from '@/lib/mock-data';

interface AuthContextType {
  user: User | null;
  switchRole: (role: Role) => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  // Initialize with the first mock user (Staff)
  const [user, setUser] = useState<User | null>(MOCK_USERS[0]);
  const [isLoading, setIsLoading] = useState(false);

  const switchRole = (role: Role) => {
    setIsLoading(true);
    // Find the first user that matches the requested role
    const newUser = MOCK_USERS.find((u) => u.role === role) || MOCK_USERS[0];
    setUser(newUser);
    
    // Minimal delay to simulate state transition
    setTimeout(() => {
      setIsLoading(false);
    }, 300);
  };

  return (
    <AuthContext.Provider value={{ user, switchRole, isLoading }}>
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

"use client";

import { useState, useEffect, createContext, useContext, ReactNode } from 'react';
import { getAuth, onAuthStateChanged, User } from 'firebase/auth';
import { app } from '@/lib/firebase';

interface AuthContextType {
  user: User | null;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({ user: null, loading: true });
const auth = getAuth(app);

// This is a one-time listener.
let authInitialized = false;
let initialUser: User | null = null;

onAuthStateChanged(auth, (user) => {
    initialUser = user;
    authInitialized = true;
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(initialUser);
  const [loading, setLoading] = useState(!authInitialized);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      if (authInitialized) {
        setLoading(false);
      }
    });

    if (authInitialized && loading) {
        setLoading(false);
        setUser(initialUser);
    }

    return () => unsubscribe();
  }, [loading]);

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
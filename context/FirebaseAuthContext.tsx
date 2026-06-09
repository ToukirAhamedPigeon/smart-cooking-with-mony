'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  User, 
  signInWithPopup, 
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut, 
  onAuthStateChanged,
  GoogleAuthProvider
} from 'firebase/auth';
import { auth, googleProvider } from '@/lib/firebase';
import axios from 'axios';
import { useAppDispatch } from '@/store/hooks';
import { setUser, logout as logoutAction, setLoading } from '@/store/slices/userSlice';
import { toast } from 'sonner';

interface FirebaseAuthContextType {
  user: User | null;
  isLoading: boolean;
  signInWithGoogle: () => Promise<void>;
  signInWithEmail: (email: string, password: string) => Promise<void>;
  signUpWithEmail: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;
}

const FirebaseAuthContext = createContext<FirebaseAuthContextType | undefined>(undefined);

export function FirebaseAuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setFirebaseUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const dispatch = useAppDispatch();

  // Sync user with MongoDB
  const syncUserWithDatabase = async (firebaseUser: User) => {
    try {
      const response = await axios.post('/api/auth/firebase-login', {
        uid: firebaseUser.uid,
        email: firebaseUser.email,
        name: firebaseUser.displayName || firebaseUser.email?.split('@')[0],
        photoURL: firebaseUser.photoURL,
        provider: firebaseUser.providerData[0]?.providerId || 'email'
      });
      
      const { user: dbUser, token } = response.data;
      localStorage.setItem('auth_token', token);
      localStorage.setItem('user_data', JSON.stringify(dbUser));
      dispatch(setUser(dbUser));
      
      return dbUser;
    } catch (error) {
      console.error('Failed to sync user with database:', error);
      throw error;
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (firebaseUser) => {
      setFirebaseUser(firebaseUser);
      
      if (firebaseUser) {
        await syncUserWithDatabase(firebaseUser);
      } else {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user_data');
        dispatch(logoutAction());
      }
      
      setIsLoading(false);
    });

    return () => unsubscribe();
  }, [dispatch]);

  const signInWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, googleProvider);
      await syncUserWithDatabase(result.user);
      toast.success(`Welcome ${result.user.displayName || result.user.email}!`);
    } catch (error: any) {
      console.error('Google sign-in error:', error);
      if (error.code === 'auth/popup-blocked') {
        toast.error('Popup was blocked. Please allow popups for this site.');
      } else if (error.code === 'auth/cancelled-popup-request') {
        toast.error('Sign in was cancelled.');
      } else {
        toast.error('Failed to sign in with Google');
      }
      throw error;
    }
  };

  const signInWithEmail = async (email: string, password: string) => {
    try {
      const result = await signInWithEmailAndPassword(auth, email, password);
      await syncUserWithDatabase(result.user);
      toast.success(`Welcome back!`);
    } catch (error: any) {
      console.error('Email sign-in error:', error);
      if (error.code === 'auth/user-not-found') {
        toast.error('No account found with this email.');
      } else if (error.code === 'auth/wrong-password') {
        toast.error('Incorrect password.');
      } else if (error.code === 'auth/invalid-email') {
        toast.error('Invalid email address.');
      } else {
        toast.error('Failed to sign in. Please try again.');
      }
      throw error;
    }
  };

  const signUpWithEmail = async (email: string, password: string, name: string) => {
    try {
      const result = await createUserWithEmailAndPassword(auth, email, password);
      // Update profile with name
      // Note: You might need to update the user profile in Firebase
      await syncUserWithDatabase(result.user);
      toast.success(`Welcome ${name}! Your account has been created.`);
    } catch (error: any) {
      console.error('Email sign-up error:', error);
      if (error.code === 'auth/email-already-in-use') {
        toast.error('An account already exists with this email.');
      } else if (error.code === 'auth/weak-password') {
        toast.error('Password should be at least 6 characters.');
      } else if (error.code === 'auth/invalid-email') {
        toast.error('Invalid email address.');
      } else {
        toast.error('Failed to create account. Please try again.');
      }
      throw error;
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
      toast.success('Logged out successfully');
    } catch (error) {
      console.error('Logout error:', error);
      toast.error('Failed to logout');
      throw error;
    }
  };

  return (
    <FirebaseAuthContext.Provider
      value={{
        user,
        isLoading,
        signInWithGoogle,
        signInWithEmail,
        signUpWithEmail,
        logout,
      }}
    >
      {children}
    </FirebaseAuthContext.Provider>
  );
}

export function useFirebaseAuth() {
  const context = useContext(FirebaseAuthContext);
  if (context === undefined) {
    throw new Error('useFirebaseAuth must be used within a FirebaseAuthProvider');
  }
  return context;
}
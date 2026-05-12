import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import {
  auth,
  signInWithGoogle,
  signUpWithEmail,
  signInWithEmail,
  resetPassword,
  setupRecaptcha,
  sendOtp,
  logout as firebaseLogout,
  onAuthStateChanged,
  User,
  ConfirmationResult,
} from '../lib/firebase';
import { RecaptchaVerifier } from 'firebase/auth';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  error: string | null;
  loginWithGoogle: () => Promise<void>;
  loginWithEmail: (email: string, password: string) => Promise<void>;
  signupWithEmail: (email: string, password: string, displayName?: string) => Promise<void>;
  sendPhoneOtp: (phoneNumber: string, containerId: string) => Promise<void>;
  verifyOtp: (otp: string) => Promise<void>;
  forgotPassword: (email: string) => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
  loginAsDemo: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  const [recaptchaVerifier, setRecaptchaVerifier] = useState<RecaptchaVerifier | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const clearError = () => setError(null);

  const getErrorMessage = (code: string): string => {
    const errorMap: Record<string, string> = {
      'auth/email-already-in-use': 'This email is already registered. Try logging in instead.',
      'auth/invalid-email': 'Please enter a valid email address.',
      'auth/user-not-found': 'No account found with this email.',
      'auth/wrong-password': 'Incorrect password. Please try again.',
      'auth/weak-password': 'Password must be at least 6 characters.',
      'auth/too-many-requests': 'Too many attempts. Please try again later.',
      'auth/invalid-phone-number': 'Please enter a valid phone number with country code.',
      'auth/invalid-verification-code': 'Invalid OTP code. Please check and try again.',
      'auth/code-expired': 'OTP has expired. Please request a new one.',
      'auth/popup-blocked': 'Popup was blocked. Please allow popups for this site.',
      'auth/popup-closed-by-user': 'Sign-in was cancelled.',
      'auth/network-request-failed': 'Network error. Check your internet connection.',
      'auth/unauthorized-domain': 'This domain is not authorized. Add localhost in Firebase Console.',
      'auth/invalid-credential': 'Invalid credentials. Please check your email and password.',
      'auth/quota-exceeded': 'SMS quota exceeded. Try again later.',
      'auth/captcha-check-failed': 'reCAPTCHA verification failed. Please refresh.',
      'auth/missing-phone-number': 'Please enter your phone number.',
    };
    return errorMap[code] || 'Something went wrong. Please try again.';
  };

  const loginWithGoogle = async () => {
    setError(null);
    try {
      await signInWithGoogle();
    } catch (err: any) {
      setError(getErrorMessage(err.code));
      throw err;
    }
  };

  const loginWithEmail = async (email: string, password: string) => {
    setError(null);
    
    // DEMO ACCOUNT BYPASS
    if (email.toLowerCase() === 'admin@musefit.com' && password === 'password123') {
      const mockUser = {
        uid: 'demo-user-123',
        email: 'admin@musefit.com',
        displayName: 'MuseFit Admin',
        emailVerified: true,
      } as User;
      setUser(mockUser);
      return;
    }

    try {
      await signInWithEmail(email, password);
    } catch (err: any) {
      if (err.message?.includes('404') || err.code === 'auth/api-key-not-valid' || err.code === 'auth/internal-error') {
        setError('Firebase Auth service is not enabled for this project. Please enable "Email/Password" in Firebase Console, or use the Demo Login.');
      } else {
        setError(getErrorMessage(err.code));
      }
      throw err;
    }
  };

  const signupWithEmail = async (email: string, password: string, displayName?: string) => {
    setError(null);
    try {
      await signUpWithEmail(email, password, displayName);
    } catch (err: any) {
      if (err.message?.includes('404')) {
        setError('Firebase Auth service is not enabled. Please enable "Email/Password" in Firebase Console.');
      } else {
        setError(getErrorMessage(err.code));
      }
      throw err;
    }
  };

  const loginAsDemo = () => {
    const mockUser = {
      uid: 'demo-user-123',
      email: 'admin@musefit.com',
      displayName: 'MuseFit Admin',
      emailVerified: true,
    } as User;
    setUser(mockUser);
    setError(null);
  };

  const sendPhoneOtp = async (phoneNumber: string, containerId: string) => {
    setError(null);
    try {
      if (recaptchaVerifier) recaptchaVerifier.clear();
      const verifier = setupRecaptcha(containerId);
      setRecaptchaVerifier(verifier);
      const result = await sendOtp(phoneNumber, verifier);
      setConfirmationResult(result);
    } catch (err: any) {
      setError(getErrorMessage(err.code));
      throw err;
    }
  };

  const verifyOtp = async (otp: string) => {
    setError(null);
    if (!confirmationResult) {
      setError('Please request OTP first.');
      throw new Error('No confirmation result');
    }
    try {
      await confirmationResult.confirm(otp);
      setConfirmationResult(null);
    } catch (err: any) {
      setError(getErrorMessage(err.code));
      throw err;
    }
  };

  const forgotPassword = async (email: string) => {
    setError(null);
    try {
      await resetPassword(email);
    } catch (err: any) {
      setError(getErrorMessage(err.code));
      throw err;
    }
  };

  const logout = async () => {
    setError(null);
    try {
      // If mock user
      if (user?.uid === 'demo-user-123') {
        setUser(null);
        return;
      }
      await firebaseLogout();
    } catch (err: any) {
      setError(getErrorMessage(err.code));
      throw err;
    }
  };

  const value: AuthContextType = {
    user,
    loading,
    error,
    loginWithGoogle,
    loginWithEmail,
    signupWithEmail,
    sendPhoneOtp,
    verifyOtp,
    forgotPassword,
    logout,
    clearError,
    loginAsDemo,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

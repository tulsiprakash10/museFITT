import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Mail, Lock, Eye, EyeOff, ArrowRight, UserCheck } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { View } from '../types';

interface LoginViewProps {
  onLoginSuccess: () => void;
  onNavigate: (view: View) => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onLoginSuccess, onNavigate }) => {
  const { loginWithEmail, loginWithGoogle, loginAsDemo, error, clearError } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleEmailLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    setLoading(true);
    clearError();
    try {
      await loginWithEmail(email, password);
      onLoginSuccess();
    } catch { /* context handles error */ } finally { setLoading(false); }
  };

  const handleGoogleLogin = async () => {
    setGoogleLoading(true);
    clearError();
    try {
      await loginWithGoogle();
      onLoginSuccess();
    } catch { /* context handles error */ } finally { setGoogleLoading(false); }
  };

  const handleDemoLogin = () => {
    loginAsDemo();
    onLoginSuccess();
  };

  return (
    <div className="auth-page">
      <div className="auth-glow auth-glow-1" />
      <div className="auth-glow auth-glow-2" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="auth-card"
      >
        {/* Logo */}
        <div className="auth-logo">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.15, type: 'spring', stiffness: 200 }}
            className="auth-logo-icon"
          >
            <Sparkles size={28} />
          </motion.div>
          <h1 className="auth-logo-title">MuseFit</h1>
          <p className="auth-logo-sub">DIGITAL HERITAGE VAULT</p>
        </div>

        <div className="auth-heading">
          <h2>Sign in to your account</h2>
          <p>Welcome back! Use the demo login if Firebase is not configured.</p>
        </div>

        {/* Error */}
        <AnimatePresence>
          {error && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
              <div className="auth-error">{error}</div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Demo Login Button */}
        <button 
          onClick={handleDemoLogin}
          className="auth-btn-primary mb-4"
          style={{ background: 'linear-gradient(135deg, #2F3E2C, #4a5d46)', marginBottom: '1.5rem' }}
        >
          <UserCheck size={18} />
          <span>Demo Login (Instant Access)</span>
        </button>

        <div className="auth-divider"><span>or sign in manually</span></div>

        {/* Email + Password Form */}
        <form onSubmit={handleEmailLogin} className="auth-form">
          <div className="auth-field">
            <label htmlFor="login-email">Email</label>
            <div className="auth-input-group">
              <Mail size={16} className="auth-input-icon" />
              <input id="login-email" type="email" placeholder="admin@musefit.com" value={email} onChange={(e) => setEmail(e.target.value)} className="auth-input" autoComplete="email" />
            </div>
          </div>

          <div className="auth-field">
            <div className="auth-field-header">
              <label htmlFor="login-password">Password</label>
              <button type="button" onClick={() => onNavigate('forgot-password')} className="auth-forgot">Forgot password?</button>
            </div>
            <div className="auth-input-group">
              <Lock size={16} className="auth-input-icon" />
              <input id="login-password" type={showPassword ? 'text' : 'password'} placeholder="password123" value={password} onChange={(e) => setPassword(e.target.value)} className="auth-input" autoComplete="current-password" />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="auth-input-toggle">
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <button type="submit" disabled={loading || !email || !password} className="auth-btn-primary">
            {loading ? <div className="auth-spinner" /> : <><span>Sign In</span><ArrowRight size={16} /></>}
          </button>
        </form>

        {/* Divider */}
        <div className="auth-divider"><span>social login</span></div>

        {/* Google */}
        <button onClick={handleGoogleLogin} disabled={googleLoading} className="auth-btn-google">
          {googleLoading ? <div className="auth-spinner-sm" /> : (
            <>
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span>Continue with Google</span>
            </>
          )}
        </button>

        {/* Signup link */}
        <p className="auth-footer">
          Don't have an account? <button onClick={() => onNavigate('signup')} className="auth-link">Sign up</button>
        </p>
      </motion.div>
    </div>
  );
};

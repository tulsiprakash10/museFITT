import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Mail, Lock, Eye, EyeOff, User, ArrowRight, ArrowLeft, Check, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { View } from '../types';

interface SignupViewProps {
  onSignupSuccess: () => void;
  onNavigate: (view: View) => void;
}

export const SignupView: React.FC<SignupViewProps> = ({ onSignupSuccess, onNavigate }) => {
  const { signupWithEmail, error, clearError } = useAuth();
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const passwordsMatch = password && confirmPassword && password === confirmPassword;
  const passwordsMismatch = password && confirmPassword && password !== confirmPassword;

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password || password !== confirmPassword || password.length < 6) return;
    setLoading(true);
    clearError();
    try {
      await signupWithEmail(email, password, displayName || undefined);
      onSignupSuccess();
    } catch { /* context handles error */ } finally { setLoading(false); }
  };

  return (
    <div className="auth-page">
      <div className="auth-glow auth-glow-1" />
      <div className="auth-glow auth-glow-2" />
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="auth-card">
        <button onClick={() => onNavigate('login')} className="auth-back-btn"><ArrowLeft size={14} /> Back to sign in</button>

        <div className="auth-logo">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.1, type: 'spring', stiffness: 200 }} className="auth-logo-icon">
            <Sparkles size={28} />
          </motion.div>
          <h1 className="auth-logo-title">Create Account</h1>
          <p className="auth-logo-sub">Join the MuseFit community</p>
        </div>

        <AnimatePresence>
          {error && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
              <div className="auth-error">{error}</div>
            </motion.div>
          )}
        </AnimatePresence>

        <form onSubmit={handleSignup} className="auth-form">
          <div className="auth-field">
            <label>Full Name</label>
            <div className="auth-input-group">
              <User size={16} className="auth-input-icon" />
              <input type="text" placeholder="John Doe" value={displayName} onChange={(e) => setDisplayName(e.target.value)} className="auth-input" autoComplete="name" />
            </div>
          </div>

          <div className="auth-field">
            <label>Email</label>
            <div className="auth-input-group">
              <Mail size={16} className="auth-input-icon" />
              <input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} className="auth-input" autoComplete="email" required />
            </div>
          </div>

          <div className="auth-field">
            <label>Password</label>
            <div className="auth-input-group">
              <Lock size={16} className="auth-input-icon" />
              <input type={showPassword ? 'text' : 'password'} placeholder="Min 6 characters" value={password} onChange={(e) => setPassword(e.target.value)} className="auth-input" autoComplete="new-password" required minLength={6} />
              <button type="button" onClick={() => setShowPassword(!showPassword)} className="auth-input-toggle">
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          <div className="auth-field">
            <label>Confirm Password</label>
            <div className="auth-input-group" style={passwordsMismatch ? { borderColor: 'rgba(239,68,68,0.5)' } : passwordsMatch ? { borderColor: 'rgba(34,197,94,0.4)' } : {}}>
              <Lock size={16} className="auth-input-icon" />
              <input type="password" placeholder="Re-enter password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} className="auth-input" required />
              {passwordsMatch && <Check size={16} style={{ color: '#22c55e', flexShrink: 0 }} />}
              {passwordsMismatch && <X size={16} style={{ color: '#ef4444', flexShrink: 0 }} />}
            </div>
          </div>

          <button type="submit" disabled={loading || !email || !password || !confirmPassword || password !== confirmPassword} className="auth-btn-primary">
            {loading ? <div className="auth-spinner" /> : <><span>Create Account</span><ArrowRight size={16} /></>}
          </button>
        </form>

        <p className="auth-footer">Already have an account? <button onClick={() => onNavigate('login')} className="auth-link">Sign in</button></p>
      </motion.div>
    </div>
  );
};

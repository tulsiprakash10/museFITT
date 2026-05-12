import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, ArrowLeft, ArrowRight, CheckCircle, Send } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { View } from '../types';

interface ForgotPasswordViewProps {
  onNavigate: (view: View) => void;
}

export const ForgotPasswordView: React.FC<ForgotPasswordViewProps> = ({ onNavigate }) => {
  const { forgotPassword, error, clearError } = useAuth();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true); clearError();
    try { await forgotPassword(email); setSent(true); }
    catch { /* context handles error */ } finally { setLoading(false); }
  };

  return (
    <div className="auth-page">
      <div className="auth-glow auth-glow-1" /><div className="auth-glow auth-glow-2" />
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="auth-card">
        <button onClick={() => onNavigate('login')} className="auth-back-btn"><ArrowLeft size={14} /> Back to sign in</button>

        <AnimatePresence mode="wait">
          {!sent ? (
            <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, x: -20 }}>
              <div className="auth-logo">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.1, type: 'spring', stiffness: 200 }} className="auth-logo-icon">
                  <Send size={28} />
                </motion.div>
                <h1 className="auth-logo-title">Reset Password</h1>
                <p className="auth-logo-sub">Enter your email and we'll send a reset link</p>
              </div>

              <AnimatePresence>
                {error && <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}><div className="auth-error">{error}</div></motion.div>}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="auth-form">
                <div className="auth-field">
                  <label>Email</label>
                  <div className="auth-input-group">
                    <Mail size={16} className="auth-input-icon" />
                    <input type="email" placeholder="you@example.com" value={email} onChange={e => setEmail(e.target.value)} className="auth-input" autoComplete="email" required />
                  </div>
                </div>
                <button type="submit" disabled={loading || !email} className="auth-btn-primary">
                  {loading ? <div className="auth-spinner" /> : <><span>Send Reset Link</span><ArrowRight size={16} /></>}
                </button>
              </form>
            </motion.div>
          ) : (
            <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: 'center', padding: '1.5rem 0' }}>
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                style={{ width: 72, height: 72, margin: '0 auto 1.5rem', borderRadius: '50%', background: 'rgba(197,160,89,0.1)', border: '1px solid rgba(197,160,89,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <CheckCircle size={36} color="#C5A059" />
              </motion.div>
              <h2 style={{ fontSize: '1.3rem', color: '#2F3E2C', marginBottom: '0.5rem', fontFamily: '"Noto Serif", serif' }}>Check Your Email</h2>
              <p style={{ fontSize: '0.85rem', color: '#6b7264', marginBottom: '1.5rem', lineHeight: 1.6 }}>
                We sent a reset link to <span style={{ color: '#C5A059', fontWeight: 600 }}>{email}</span>
              </p>
              <button onClick={() => onNavigate('login')} className="auth-btn-primary">Back to Sign In <ArrowRight size={16} /></button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};

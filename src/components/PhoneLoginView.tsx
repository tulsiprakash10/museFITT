import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, ArrowLeft, ArrowRight, Shield, RefreshCw } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { View } from '../types';

interface PhoneLoginViewProps {
  onLoginSuccess: () => void;
  onNavigate: (view: View) => void;
}

type Step = 'phone' | 'otp';

const OtpInput: React.FC<{ length: number; value: string; onChange: (v: string) => void; disabled?: boolean }> = ({ length, value, onChange, disabled }) => {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  useEffect(() => { refs.current[0]?.focus(); }, []);

  const handleChange = (idx: number, char: string) => {
    if (!/^\d*$/.test(char)) return;
    const arr = value.split('');
    arr[idx] = char;
    onChange(arr.join('').slice(0, length));
    if (char && idx < length - 1) refs.current[idx + 1]?.focus();
  };

  const handleKey = (idx: number, e: React.KeyboardEvent) => {
    if (e.key === 'Backspace' && !value[idx] && idx > 0) {
      refs.current[idx - 1]?.focus();
      const arr = value.split(''); arr[idx - 1] = ''; onChange(arr.join(''));
    }
  };

  return (
    <div style={{ display: 'flex', gap: '0.6rem', justifyContent: 'center' }}>
      {Array.from({ length }).map((_, i) => (
        <input key={i} ref={el => { refs.current[i] = el; }} type="text" inputMode="numeric" maxLength={1}
          value={value[i] || ''} onChange={e => handleChange(i, e.target.value)} onKeyDown={e => handleKey(i, e)}
          disabled={disabled} className="otp-input" />
      ))}
    </div>
  );
};

export const PhoneLoginView: React.FC<PhoneLoginViewProps> = ({ onLoginSuccess, onNavigate }) => {
  const { sendPhoneOtp, verifyOtp, error, clearError } = useAuth();
  const [step, setStep] = useState<Step>('phone');
  const [countryCode, setCountryCode] = useState('+91');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);

  useEffect(() => { if (resendTimer > 0) { const t = setTimeout(() => setResendTimer(resendTimer - 1), 1000); return () => clearTimeout(t); } }, [resendTimer]);

  const handleSendOtp = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!phoneNumber || phoneNumber.replace(/\s/g, '').length < 10) return;
    setLoading(true); clearError();
    try { await sendPhoneOtp(`${countryCode}${phoneNumber}`, 'recaptcha-container'); setStep('otp'); setResendTimer(30); }
    catch { /* context handles error */ } finally { setLoading(false); }
  };

  const handleVerify = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (otp.length !== 6) return;
    setLoading(true); clearError();
    try { await verifyOtp(otp); onLoginSuccess(); }
    catch { setOtp(''); } finally { setLoading(false); }
  };

  return (
    <div className="auth-page">
      <div className="auth-glow auth-glow-1" /><div className="auth-glow auth-glow-2" />
      <div id="recaptcha-container" />
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="auth-card">
        <button onClick={() => step === 'otp' ? (setStep('phone'), clearError(), setOtp('')) : onNavigate('login')} className="auth-back-btn">
          <ArrowLeft size={14} /> {step === 'otp' ? 'Change number' : 'Back to sign in'}
        </button>

        <div className="auth-logo">
          <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.1, type: 'spring', stiffness: 200 }} className="auth-logo-icon">
            {step === 'phone' ? <Phone size={28} /> : <Shield size={28} />}
          </motion.div>
          <h1 className="auth-logo-title">{step === 'phone' ? 'Phone Login' : 'Verify OTP'}</h1>
          <p className="auth-logo-sub">{step === 'phone' ? "We'll send a verification code" : `Code sent to ${countryCode} ${phoneNumber}`}</p>
        </div>

        <AnimatePresence>
          {error && <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}><div className="auth-error">{error}</div></motion.div>}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {step === 'phone' ? (
            <motion.form key="phone" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} onSubmit={handleSendOtp} className="auth-form">
              <div className="auth-field">
                <label>Phone Number</label>
                <div className="auth-input-group">
                  <select value={countryCode} onChange={e => setCountryCode(e.target.value)} className="auth-country-select">
                    <option value="+91">🇮🇳 +91</option><option value="+1">🇺🇸 +1</option><option value="+44">🇬🇧 +44</option>
                  </select>
                  <input type="tel" placeholder="9876543210" value={phoneNumber} onChange={e => setPhoneNumber(e.target.value.replace(/[^\d\s]/g, ''))} className="auth-input" required />
                </div>
              </div>
              <button type="submit" disabled={loading || phoneNumber.length < 10} className="auth-btn-primary">
                {loading ? <div className="auth-spinner" /> : <><span>Send OTP</span><ArrowRight size={16} /></>}
              </button>
            </motion.form>
          ) : (
            <motion.form key="otp" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} onSubmit={handleVerify} className="auth-form">
              <OtpInput length={6} value={otp} onChange={setOtp} disabled={loading} />
              <button type="submit" disabled={loading || otp.length !== 6} className="auth-btn-primary" style={{ marginTop: '1.5rem' }}>
                {loading ? <div className="auth-spinner" /> : <><span>Verify & Sign In</span><ArrowRight size={16} /></>}
              </button>
              <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                <button type="button" onClick={() => resendTimer <= 0 && handleSendOtp()} disabled={resendTimer > 0}
                  style={{ fontSize: '0.8rem', color: resendTimer > 0 ? '#9ca396' : '#C5A059', background: 'none', border: 'none', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
                  <RefreshCw size={13} /> {resendTimer > 0 ? `Resend in ${resendTimer}s` : 'Resend OTP'}
                </button>
              </div>
            </motion.form>
          )}
        </AnimatePresence>

        <p className="auth-footer">Prefer email? <button onClick={() => onNavigate('login')} className="auth-link">Sign in with email</button></p>
      </motion.div>
    </div>
  );
};

import React, { useState, useEffect } from 'react';
import { View } from './types';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SplashView } from './components/SplashView';
import { HomeView } from './components/HomeView';
import { DashboardView } from './components/DashboardView';
import { LibraryView } from './components/LibraryView';
import { UploadView } from './components/UploadView';
import { ProfileView } from './components/ProfileView';
import { LoginView } from './components/LoginView';
import { SignupView } from './components/SignupView';
import { PhoneLoginView } from './components/PhoneLoginView';
import { ForgotPasswordView } from './components/ForgotPasswordView';
import { useAuth } from './context/AuthContext';

export default function App() {
  const [view, setView] = useState<View>('splash');
  const [showUI, setShowUI] = useState(false);
  const { user, loading: authLoading, logout } = useAuth();

  // Handle post-login redirection
  useEffect(() => {
    if (user && (view === 'login' || view === 'signup' || view === 'phone-login' || view === 'splash')) {
      // If we're on an auth view or splash and user is logged in, go to dashboard
      if (view !== 'splash') {
        setView('dashboard');
        setShowUI(true);
      }
    }
  }, [user, view]);

  const handleNavigate = (newView: View) => {
    // Protected routes
    if (['upload', 'profile', 'dashboard', 'library'].includes(newView)) {
      if (!user) {
        setView('login');
        return;
      }
    }
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setView(newView);
  };

  const handleSplashComplete = () => {
    if (user) {
      setView('dashboard');
    } else {
      setView('home');
    }
    setShowUI(true);
  };

  const handleLoginSuccess = () => {
    setView('dashboard');
    setShowUI(true);
  };

  const handleLogout = async () => {
    await logout();
    setView('home');
  };

  if (authLoading) return null;

  if (view === 'splash') {
    return <SplashView onComplete={handleSplashComplete} />;
  }

  // Auth views - rendered full-screen without navbar/footer
  if (view === 'login') {
    return <LoginView onLoginSuccess={handleLoginSuccess} onNavigate={handleNavigate} />;
  }
  if (view === 'signup') {
    return <SignupView onSignupSuccess={handleLoginSuccess} onNavigate={handleNavigate} />;
  }
  if (view === 'phone-login') {
    return <PhoneLoginView onLoginSuccess={handleLoginSuccess} onNavigate={handleNavigate} />;
  }
  if (view === 'forgot-password') {
    return <ForgotPasswordView onNavigate={handleNavigate} />;
  }

  return (
    <div className="min-h-screen bg-surface selection:bg-secondary-container selection:text-on-secondary-container">
      {showUI && (
        <Navbar 
          currentView={view} 
          onNavigate={handleNavigate} 
          user={user} 
          onLogout={handleLogout} 
        />
      )}
      
      <main className="animate-in fade-in duration-1000">
        {view === 'home' && (
          <HomeView onExplore={() => handleNavigate(user ? 'dashboard' : 'login')} />
        )}
        {view === 'dashboard' && <DashboardView onAction={handleNavigate} />}
        {view === 'library' && <LibraryView />}
        {view === 'upload' && <UploadView />}
        {view === 'profile' && <ProfileView />}
      </main>

      {showUI && <Footer />}
    </div>
  );
}
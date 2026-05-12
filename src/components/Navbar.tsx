import React from 'react';
import { ShoppingBag, Search, LogOut } from 'lucide-react';
import { View } from '../types';
import { cn } from '../lib/utils';
import { User } from '../lib/firebase';

interface NavbarProps {
  currentView: View;
  onNavigate: (view: View) => void;
  user?: User | null;
  onLogout?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate, user, onLogout }) => {
  return (
    <nav className="fixed top-0 left-0 w-full z-40 bg-[#FAF9F6]/90 backdrop-blur-md border-b-[0.5px] border-muse-gold/20 shadow-luxury">
      <div className="max-w-[1440px] mx-auto px-10 py-5 flex justify-between items-center">
        <div 
          onClick={() => onNavigate('home')}
          className="text-3xl font-serif font-light tracking-[0.25em] uppercase text-muse-olive cursor-pointer hover:opacity-80 transition-opacity"
        >
          MuseFit
        </div>

        <div className="hidden md:flex items-center space-x-10">
          <NavItem 
            label="Collections" 
            isActive={currentView === 'home'} 
            onClick={() => onNavigate('home')} 
          />
          <NavItem 
            label="Wardrobe" 
            isActive={currentView === 'library' || currentView === 'dashboard'} 
            onClick={() => onNavigate('dashboard')} 
          />
          <NavItem 
            label="Stylist AI" 
            isActive={false} 
            onClick={() => {}} 
          />
          <NavItem 
            label="Studio" 
            isActive={currentView === 'profile'} 
            onClick={() => onNavigate('profile')} 
          />
        </div>

        <div className="flex items-center space-x-6">
          <button className="text-muse-olive hover:opacity-60 transition-opacity">
            <Search size={20} strokeWidth={1.5} />
          </button>
          <button className="text-muse-olive hover:opacity-60 transition-opacity relative">
            <ShoppingBag size={20} strokeWidth={1.5} />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-muse-gold rounded-full" />
          </button>

          {user ? (
            <div className="flex items-center gap-4 border-l border-muse-gold/10 pl-6">
              <div 
                onClick={() => onNavigate('profile')}
                className="w-10 h-10 rounded-full border border-muse-gold/20 overflow-hidden cursor-pointer hover:border-muse-gold transition-colors"
              >
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName || 'User'} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full bg-muse-gold/10 flex items-center justify-center text-muse-gold font-bold">
                    {user.displayName?.[0] || user.email?.[0] || 'U'}
                  </div>
                )}
              </div>
              <button 
                onClick={onLogout}
                className="text-stone-400 hover:text-muse-olive transition-colors group"
                title="Logout"
              >
                <LogOut size={18} strokeWidth={1.5} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          ) : (
            <button 
              onClick={() => onNavigate('login')}
              className={cn(
                "font-serif text-[10px] font-bold tracking-widest uppercase border border-muse-gold/30 px-6 py-2 hover:bg-muse-gold hover:text-white transition-all shadow-sm",
                currentView === 'login' && "bg-muse-gold text-white border-muse-gold"
              )}
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

const NavItem: React.FC<{ label: string, isActive: boolean, onClick: () => void }> = ({ label, isActive, onClick }) => (
  <button 
    onClick={onClick}
    className={cn(
      "font-serif text-sm tracking-widest uppercase transition-colors duration-300",
      isActive ? "text-muse-olive border-b border-muse-olive pb-1" : "text-stone-500 hover:text-muse-olive"
    )}
  >
    {label}
  </button>
);

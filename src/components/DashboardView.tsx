import React from 'react';
import { motion } from 'motion/react';
import { CloudUpload, User, MapPin, Stars, Package, Palette, Ruler, Brush, Share2, Info, ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';
import { View } from '../types';

interface DashboardProps {
  onAction: (view: View) => void;
}

export const DashboardView: React.FC<DashboardProps> = ({ onAction }) => {
  return (
    <div className="pt-24 px-10 max-w-[1440px] mx-auto pb-20">
      <header className="mb-20 flex flex-col md:flex-row justify-between items-end gap-8">
        <div className="space-y-4">
          <h1 className="font-serif text-6xl text-muse-olive tracking-tight">
            Namaste, <span className="font-light italic text-muse-gold">Aarav</span>.
          </h1>
          <p className="font-sans text-xl text-on-surface-variant max-w-lg leading-relaxed">
            Welcome back to your digital sanctuary. Your MuseFit Wardrobe is curated and ready for today's inspirations.
          </p>
        </div>
        <div className="text-right space-y-2">
          <div className="font-sans text-[10px] font-bold text-muse-gold uppercase tracking-[0.3em]">Next Occasion</div>
          <div className="font-serif text-3xl text-muse-olive">Gala Night, Jaipur</div>
          <div className="font-sans text-sm text-stone-400 opacity-60">Saturday, 8:00 PM</div>
        </div>
      </header>

      {/* Action Hub */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
        <HubCard 
          icon={<CloudUpload size={24} />} 
          title="Upload Clothes" 
          desc="Digitize your latest artisanal acquisitions with AI-powered tagging."
          actionText="Process Collection"
          onClick={() => onAction('upload')}
        />
        <HubCard 
          icon={<User size={24} />} 
          title="Profile" 
          desc="Adjust your sizing, preferences, and signature style profile."
          actionText="Edit Settings"
          onClick={() => onAction('profile')}
        />
        <HubCard 
          icon={<Package size={24} />} 
          title="View Wardrobe" 
          desc="Explore 142 curated items from your personal heritage collection."
          actionText="Enter Gallery"
          onClick={() => onAction('library')}
        />
        <HubCard 
          icon={<Stars size={24} />} 
          title="Outfit Suggestions" 
          desc="AI Stylist ensemble recommendations for your upcoming events."
          actionText="Get Styled"
          onClick={() => {}}
        />
      </section>

      {/* Secondary Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
        <div className="lg:col-span-2 relative group overflow-hidden rounded-xl h-[600px] shadow-luxury">
          <img 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBv76G-1t8NJmL7iQajVQxJQQGpG4wxqEi2QXV-ytWtOMfXzG7bFFpbrD9WAS61ydDf2BLs9pPIoEfrL10jcDOfjdUdNH7GZ9TIVx3VROqNl1TFewSkgy5QaUQDNBg_BnEAllpl9K-MDt9yBV0tK8PgZOapKqaA3AoF07zpNhtXAs2Q1HDremd-Dc_yRft15PjQ7W1Z_2bCpbqSkhiRD90KpK6IOblS2hAeIK4xUy6SO2YDJqXrzLEHGxbOEZOWw-gLs-vaN1j4qek"
            className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
            alt="Featured Look"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-muse-olive/90 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 p-10 w-full flex justify-between items-end">
            <div className="space-y-3">
              <span className="text-white/60 text-[10px] font-bold uppercase tracking-[0.4em]">Editor's Choice</span>
              <h2 className="text-white font-serif text-5xl">Modern Heritage</h2>
              <p className="text-white/80 font-sans italic">A fusion of Jaipur linen and contemporary minimalist tailoring.</p>
            </div>
            <button className="bg-muse-gold text-white px-10 py-4 font-sans text-[10px] font-bold uppercase tracking-widest rounded-full hover:bg-muse-gold/90 transition-all flex items-center shadow-2xl gold-shimmer">
              View Look
            </button>
          </div>
        </div>

        <div className="bg-surface-container-low border border-muse-gold/10 p-10 rounded-xl relative overflow-hidden silk-texture">
          <h3 className="font-serif text-3xl text-muse-olive mb-10 border-b border-muse-gold/10 pb-6">Style Log</h3>
          <div className="space-y-10">
            <LogItem 
              type="AI SUGGESTION"
              title="New Ensemble Generated"
              desc="Recommended: 'Indigo Silk Nehru Jacket' for Semi-Formal dinner."
              time="2 hours ago"
              isNew
            />
            <LogItem 
              type="WARDROBE UPDATE"
              title="Collection Synced"
              desc="Added 3 new items from the 'Monsoon Heritage' collection."
              time="Yesterday"
            />
            <LogItem 
              type="STYLING SESSION"
              title="Moodboard Created"
              desc="Collaborated with AI Stylist on 'Corporate Gala' moodboard."
              time="3 days ago"
            />
          </div>
          <button className="mt-16 w-full py-4 border-t border-muse-gold/10 font-sans text-[10px] font-bold uppercase tracking-widest text-muse-olive hover:text-muse-gold transition-colors">
            Full Activity Archive
          </button>
        </div>
      </div>
    </div>
  );
};

const HubCard: React.FC<{ icon: React.ReactNode, title: string, desc: string, actionText: string, onClick: () => void }> = ({ icon, title, desc, actionText, onClick }) => (
  <div 
    onClick={onClick}
    className="group relative bg-muse-beige border border-muse-gold/10 p-10 flex flex-col justify-between min-h-[350px] shadow-luxury transition-all duration-500 cursor-pointer overflow-hidden rounded-xl jaal-pattern"
  >
    <div className="relative z-10">
      <div className="w-14 h-14 bg-white flex items-center justify-center rounded-full mb-8 shadow-sm border border-muse-gold/5 group-hover:border-muse-gold transition-colors duration-300">
        <span className="text-muse-olive">{icon}</span>
      </div>
      <h3 className="font-serif text-2xl text-muse-olive mb-4">{title}</h3>
      <p className="font-sans text-sm text-on-surface-variant leading-relaxed">{desc}</p>
    </div>
    <div className="relative z-10 flex items-center text-muse-gold font-sans text-[10px] font-bold uppercase tracking-[0.2em] group-hover:translate-x-2 transition-transform duration-300">
      {actionText} <ArrowRight className="ml-2 w-4 h-4" />
    </div>
  </div>
);

const LogItem: React.FC<{ type: string, title: string, desc: string, time: string, isNew?: boolean }> = ({ type, title, desc, time, isNew }) => (
  <div className="flex items-start space-x-5 group cursor-default">
    <div className={`w-2.5 h-2.5 mt-2 rounded-full flex-shrink-0 ${isNew ? 'bg-muse-gold shadow-[0_0_10px_rgba(197,160,89,0.8)]' : 'bg-stone-300'}`} />
    <div className="space-y-1">
      <span className="font-sans text-[9px] font-bold text-muse-gold uppercase tracking-widest">{type}</span>
      <h4 className="font-serif text-lg text-muse-olive">{title}</h4>
      <p className="font-sans text-xs text-on-surface-variant leading-relaxed">{desc}</p>
      <p className="font-sans text-[9px] text-stone-400 uppercase tracking-widest mt-2">{time}</p>
    </div>
  </div>
);

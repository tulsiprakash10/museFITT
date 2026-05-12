import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Stars, Settings, ChevronRight, Ruler, Brush, Palette } from 'lucide-react';
import { cn } from '../lib/utils';
import { auth } from '../lib/firebase';

export const ProfileView: React.FC = () => {
  const user = auth.currentUser;
  
  return (
    <div className="pt-24 px-10 max-w-7xl mx-auto pb-20">
      <section className="flex flex-col md:flex-row items-center md:items-end justify-between mb-20 gap-8">
        <div className="flex flex-col md:flex-row items-center gap-10">
          <div className="relative group">
            <div className="w-48 h-64 overflow-hidden border border-muse-gold/20 p-2 bg-white shadow-luxury">
              <img 
                src={user?.photoURL || "https://lh3.googleusercontent.com/aida-public/AB6AXuD-CMm7hBoTDWFo6_i4MXERWmjvXyHB5SlyRryOtI2DRqfGKXFUI4bDiVAI7-RTZjdhXWiobXWqaJzsyJftRbjWbvYW-UeCOcl8Tnn5DDvbxZ2b8EOjNLdTPREGhXHpNuoepNYuowHP69xCf28D3M-BAZdrTGVG2x9KQswtzhZF3AZ3x7vUHolHBSLpfpQuHJ47SM1Wu2feuL5uSRGbz0ZhP4_Dlm04ZGRIkkECwMYILsJ7cWVoGO7KYE6B02HEBsGKExYfXxk5zU0"} 
                alt="Profile"
                className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-secondary-container px-6 py-2 flex items-center gap-2 shadow-xl">
              <Stars size={14} className="text-on-secondary-container fill-on-secondary-container" />
              <span className="font-sans text-[10px] font-bold text-on-secondary-container tracking-widest uppercase">Member Since 2024</span>
            </div>
          </div>
          <div className="text-center md:text-left space-y-4">
            <h1 className="font-serif text-6xl text-muse-olive tracking-tight leading-none">{user?.displayName || "Anonymous Muse"}</h1>
            <p className="font-sans text-lg text-on-surface-variant flex items-center justify-center md:justify-start gap-2">
              <MapPin size={20} className="text-muse-gold" /> {user?.email || "Earthly Presence"}
            </p>
          </div>
        </div>
        <div className="text-center md:text-right">
          <h2 className="font-serif text-4xl text-muse-gold italic mb-3">My Signature Style</h2>
          <div className="h-[1px] w-24 bg-muse-gold/40 ml-auto hidden md:block" />
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-20">
        <div className="lg:col-span-8 bg-surface-container-low p-12 border border-outline-variant relative overflow-hidden group silk-texture">
           <div className="relative z-10 space-y-8">
             <span className="font-sans text-[10px] font-bold text-muse-gold uppercase tracking-[0.3em] block">Personal Identity</span>
             <h3 className="font-serif text-4xl text-muse-olive">Style DNA: Modern Heritage</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
               <p className="font-sans text-lg text-on-surface-variant leading-relaxed">
                 Your aesthetic bridges the gap between ancestral craftsmanship and contemporary silhouettes. You gravitate towards tactile hand-loomed fabrics, architectural drapes, and a palette rooted in earthen tones with metallic precision.
               </p>
               <div className="grid grid-cols-2 gap-4">
                 <div className="aspect-square overflow-hidden rounded-sm border border-muse-gold/10">
                   <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVFvVsvv6348OliERFC2hSB97gV0KBKFjMmI4Sl_sbuANgCTJPbcDuspOMuxGxusZlz3FdWh0EfcZ_su06Wvy4YB2C1E4EL63exR7Z1S6mn8deeXk3JDgDKR85vVfCpZBrAkuSFaVIEJg-P2V4QfpZ0-wyx1zfK-ALaOMWJ4PrtG6POYsG1Ou6W1VhtElD5_t44HlbRpW31IrjghB8uPjRATG96XdvG0xppCttR3iJdEFTXwZkr_4MhVOvwQfNUod8J2P3EtowJjw" className="w-full h-full object-cover grayscale transition-all group-hover:grayscale-0" alt="Detail 1" />
                 </div>
                 <div className="aspect-square overflow-hidden rounded-sm border border-muse-gold/10 mt-8">
                   <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAT1jxI_Yzz0T_xZs1nGW68Sp9ev0a666mMV-O6gMhbsNH76NstUn-k5Pf5pYsgs_V6BcGFChFPFqgWrSe8nd2fG7pMGNF1alP3X6Ba3Be4DKW2-P9PfvfTAi7gBrt6_W8ck9aVS4QRLqgDjKl74TTZEqFM5aT4Vr3tk87ykuy6CfI-0KHonTkvF0I_mRXpVzeqD2w4TzMf6dmCGtH0esMfq3YMqM4gtXYUoNy_94Zq3Pb0xM0s2xG0nuexy4S-5-YNV2ZxoVZgZ3E" className="w-full h-full object-cover" alt="Detail 2" />
                 </div>
               </div>
             </div>
           </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-8">
          <div className="flex-1 bg-muse-olive text-white p-10 relative overflow-hidden jaal-pattern">
            <div className="flex justify-between items-start mb-10">
              <span className="font-sans text-[10px] font-bold text-muse-gold uppercase tracking-widest">Statistics</span>
            </div>
            <div className="space-y-8">
              <div>
                <div className="text-6xl font-serif mb-2">142</div>
                <div className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] opacity-50">Pieces in collection</div>
              </div>
              <div className="h-[0.5px] bg-muse-gold/20 w-full" />
              <div>
                <div className="text-3xl font-serif mb-2">Ethnic</div>
                <div className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] opacity-50">Top category</div>
              </div>
            </div>
          </div>
          
          <div className="flex-1 bg-surface-container-high p-10 border border-outline-variant">
             <div className="flex justify-between items-start mb-10">
               <Palette size={20} className="text-muse-olive" />
               <span className="font-sans text-[10px] font-bold text-muse-olive uppercase tracking-widest">Color Palette</span>
             </div>
             <div className="flex gap-3">
                {['#2F3E2C', '#C5A059', '#FAF7F2', '#cd9696'].map((color, i) => (
                  <div key={i} className="w-12 h-12 rounded-full border border-black/5" style={{ backgroundColor: color }} />
                ))}
             </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        <section className="space-y-10">
          <div className="flex items-center gap-4">
            <Ruler className="text-muse-gold" size={24} />
            <h3 className="font-serif text-3xl text-muse-olive">Measurement Atelier</h3>
          </div>
          <div className="bg-white p-10 border border-outline-variant shadow-luxury rounded-sm">
            <p className="font-sans italic text-on-surface-variant mb-12">Precise metrics for the MuseFit AI Stylist.</p>
            <div className="grid grid-cols-2 gap-10">
              <InputField label="Height (cm)" value="182" />
              <InputField label="Shoulders (cm)" value="48" />
              <InputField label="Chest (cm)" value="102" />
              <InputField label="Waist (cm)" value="84" />
              <div className="col-span-2">
                <InputField label="Inseam (cm)" value="81" />
              </div>
            </div>
            <button className="mt-12 w-full bg-muse-olive text-white py-5 font-sans text-[10px] font-bold tracking-[0.3em] uppercase gold-shimmer transition-all">
              Update Silhouette
            </button>
          </div>
        </section>

        <section className="space-y-10">
          <div className="flex items-center gap-4">
            <Brush className="text-muse-gold" size={24} />
            <h3 className="font-serif text-3xl text-muse-olive">Style Preferences</h3>
          </div>
          <div className="space-y-12">
            <div>
              <span className="font-sans text-[10px] font-bold text-on-surface-variant block mb-6 tracking-widest uppercase">Curated Tags</span>
              <div className="flex flex-wrap gap-3">
                {['#Handloom', '#Minimalist', '#Festive', '#Sustainable', '#Architectural', '#Bespoke'].map(tag => (
                  <span key={tag} className={cn(
                    "px-6 py-3 border font-sans text-[10px] font-bold flex items-center justify-center uppercase tracking-widest cursor-pointer transition-all",
                    tag === '#Handloom' || tag === '#Festive' || tag === '#Bespoke'
                      ? "bg-secondary-container border-secondary-container text-muse-olive shadow-sm"
                      : "border-outline-variant text-stone-500 hover:border-muse-gold hover:text-muse-olive"
                  )}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-surface-container-low p-8 border-l-4 border-muse-gold silk-texture overflow-hidden relative">
              <h4 className="font-serif text-xl text-muse-olive mb-3">Stylist AI Recommendation</h4>
              <p className="font-sans text-on-surface-variant leading-relaxed">
                Based on your preference for <span className="text-muse-gold font-bold">#Handloom</span> and your measurements, we suggest exploring the 'Monsoon Silk' collection for your next acquisition.
              </p>
            </div>

            <div className="relative aspect-video rounded-sm overflow-hidden group shadow-luxury">
               <img 
                 src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYRlEbD7oeDGkQIauVOP0igPnoSqXv_ZFBB358-c1PfChfBgQiMZWVC7Hcvz7e6TM41AeP39hVaVrr__SUiD09TGIV_n-ntCnANPUlGfUxVk1zP0GLE_NKcAMeWvvEDNN4GkBAi8Q81QjaNyiqGWraZynl_eACJvxSaTwSDJvBokYj06f1KvYrV55DsPw_ou9Y4_xvDw2WezY4rW9lEy_JsVaSH_Jw4-TiqjqxGnXTt8Fw1820Oa1evwMinw5Q3fTeJrODARytqjQ"
                 className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                 alt="Inspiration"
               />
               <div className="absolute inset-0 bg-primary-container/20 group-hover:opacity-0 transition-opacity" />
               <div className="absolute bottom-6 left-8">
                 <h2 className="text-white font-serif text-3xl">Inspiration Board</h2>
               </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

const InputField: React.FC<{ label: string, value: string }> = ({ label, value }) => (
  <div className="space-y-2 group">
    <label className="font-sans text-[9px] font-bold text-stone-400 uppercase tracking-widest transition-colors group-focus-within:text-muse-gold">{label}</label>
    <input 
      type="text" 
      defaultValue={value}
      className="w-full bg-transparent border-b border-stone-200 py-3 font-serif text-3xl text-muse-olive focus:outline-none focus:border-muse-gold transition-colors"
    />
  </div>
);

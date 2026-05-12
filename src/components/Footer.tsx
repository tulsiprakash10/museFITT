import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-[#F2F0E9] border-t-[0.5px] border-muse-gold/10 mt-20">
      <div className="max-w-[1440px] mx-auto px-12 py-10 flex flex-col md:flex-row justify-between items-center">
        <div className="mb-8 md:mb-0">
          <div className="text-xl font-serif tracking-[0.15em] text-muse-olive mb-2 uppercase">MuseFit</div>
          <p className="text-stone-500 italic text-sm font-serif">Architecting the future of artisanal luxury.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 mb-8 md:mb-0">
          <FooterLink label="Heritage" />
          <FooterLink label="Craftsmanship" />
          <FooterLink label="Privacy" />
          <FooterLink label="Terms" />
          <FooterLink label="Sustainability" />
        </div>

        <div className="text-stone-400 text-[10px] tracking-widest uppercase text-center md:text-right">
          © {new Date().getFullYear()} MuseFit Luxury Tech. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

const FooterLink: React.FC<{ label: string }> = ({ label }) => (
  <a 
    href="#" 
    className="font-serif text-xs tracking-widest uppercase text-stone-500 hover:text-muse-gold transition-all hover:tracking-[0.2em] duration-500"
  >
    {label}
  </a>
);

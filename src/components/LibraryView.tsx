import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, Heart, Eye, Edit3, Trash2, Filter, 
  ChevronDown, Plus, MapPin, Sparkles, Wind, Info 
} from 'lucide-react';
import { DUMMY_OUTFITS, Outfit } from '../types';
import { cn } from '../lib/utils';
import { auth, db } from '../lib/firebase';
import { collection, query, where, onSnapshot, doc, updateDoc, deleteDoc, orderBy } from 'firebase/firestore';
import { handleFirestoreError, OperationType } from '../lib/firestoreUtils';

export const LibraryView: React.FC = () => {
  const [outfits, setOutfits] = useState<Outfit[]>([]);
  const [editingOutfit, setEditingOutfit] = useState<Outfit | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!auth.currentUser) return;

    const q = query(
      collection(db, "outfits"), 
      where("userId", "==", auth.currentUser.uid),
      orderBy("createdAt", "desc")
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const fetchedOutfits = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })) as Outfit[];
      setOutfits(fetchedOutfits.length > 0 ? fetchedOutfits : DUMMY_OUTFITS);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, "outfits");
    });

    return () => unsubscribe();
  }, []);

  const handleUpdateOutfit = async (updatedOutfit: Outfit) => {
    try {
      const outfitRef = doc(db, "outfits", updatedOutfit.id);
      await updateDoc(outfitRef, {
        name: updatedOutfit.name,
        material: updatedOutfit.material,
        origin: updatedOutfit.origin,
        careInstructions: updatedOutfit.careInstructions,
      });
      setEditingOutfit(null);
    } catch (error) {
      handleFirestoreError(error, OperationType.UPDATE, `outfits/${updatedOutfit.id}`);
    }
  };

  const handleDeleteOutfit = async (outfitId: string) => {
    if (!confirm("Are you sure you want to remove this garment from your archive?")) return;
    try {
      await deleteDoc(doc(db, "outfits", outfitId));
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, `outfits/${outfitId}`);
    }
  };

  return (
    <div className="pt-24 px-10 max-w-[1440px] mx-auto min-h-screen pb-20">
      <header className="flex flex-col md:flex-row justify-between items-end mb-12 border-b-[0.5px] border-muse-gold/10 pb-10">
        <div>
          <h1 className="font-serif text-5xl text-muse-olive mb-2">My Outfit Library</h1>
          <p className="font-sans text-lg text-stone-500">Your saved and AI-curated looks, meticulously organized.</p>
        </div>
        <div className="mt-8 md:mt-0 w-full md:w-80">
          <div className="relative">
            <input 
              type="text"
              className="w-full bg-transparent border-b border-muse-olive/30 py-3 pl-2 pr-10 focus:outline-none focus:border-muse-gold transition-colors font-sans"
              placeholder="Search library..."
            />
            <Search className="absolute right-2 top-3 text-muse-olive/60" size={20} />
          </div>
        </div>
      </header>

      {/* Filters */}
      <section className="flex flex-col space-y-10 mb-16">
        <div className="flex flex-wrap items-center justify-between gap-8">
          <div className="flex flex-wrap items-center gap-12">
            <FilterGroup label="Occasion" options={['Casual', 'Party', 'Work', 'Festive', 'Travel']} activeIndex={0} />
            <FilterGroup label="Style" options={['Minimal', 'Streetwear', 'Ethnic', 'Formal']} />
            <FilterGroup label="Season" options={['Summer', 'Winter', 'Monsoon']} />
          </div>

          <div className="flex flex-col items-end space-y-2">
            <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-stone-400">Sort By</span>
            <div className="flex items-center gap-2 cursor-pointer group">
              <span className="font-serif text-muse-olive">Recently Added</span>
              <ChevronDown size={14} className="text-muse-olive group-hover:translate-y-1 transition-transform" />
            </div>
          </div>
        </div>
      </section>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {loading ? (
          <div className="col-span-full flex flex-col items-center justify-center py-20 space-y-4">
            <div className="w-10 h-10 border-2 border-muse-gold border-t-transparent rounded-full animate-spin" />
            <p className="font-serif text-muse-olive italic">Consulting the archives...</p>
          </div>
        ) : (
          outfits.map((outfit) => (
            <OutfitCard 
              key={outfit.id} 
              outfit={outfit} 
              onEdit={() => setEditingOutfit(outfit)}
              onDelete={() => handleDeleteOutfit(outfit.id)}
            />
          ))
        )}
      </div>

      {/* FAB */}
      <button className="fixed bottom-10 right-10 flex items-center gap-4 bg-muse-olive text-white px-8 py-5 rounded-full shadow-2xl hover:bg-secondary-container hover:text-muse-olive transition-all group gold-shimmer">
        <Plus size={24} className="group-hover:rotate-90 transition-transform duration-300" />
        <span className="font-sans font-bold tracking-widest uppercase text-xs">Create Outfit</span>
      </button>

      <AnimatePresence>
        {editingOutfit && (
          <EditOutfitModal 
            outfit={editingOutfit} 
            onClose={() => setEditingOutfit(null)} 
            onSave={handleUpdateOutfit} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

const FilterGroup: React.FC<{ label: string, options: string[], activeIndex?: number }> = ({ label, options, activeIndex }) => (
  <div className="space-y-4">
    <span className="font-sans text-[10px] font-bold uppercase tracking-widest text-stone-400 block">{label}</span>
    <div className="flex flex-wrap gap-3">
      {options.map((opt, i) => (
        <button 
          key={opt}
          className={cn(
            "px-6 py-2 rounded-full border text-[10px] font-bold tracking-widest uppercase transition-all duration-300",
            i === activeIndex 
              ? "bg-muse-olive border-muse-olive text-white shadow-md" 
              : "border-muse-gold/20 text-stone-500 hover:border-muse-gold/50"
          )}
        >
          {opt}
        </button>
      ))}
    </div>
  </div>
);

const OutfitCard: React.FC<{ outfit: Outfit, onEdit: () => void, onDelete: () => void }> = ({ outfit, onEdit, onDelete }) => {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="group relative flex flex-col bg-white border border-muse-gold/10 hover:border-muse-gold shadow-sm hover:shadow-2xl transition-all duration-500 rounded-sm overflow-hidden min-h-[500px]"
    >
      <div className="aspect-[3/4] overflow-hidden relative">
        <img 
          src={outfit.image} 
          alt={outfit.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        {/* Hover Action Overlay */}
        <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity translate-x-4 group-hover:translate-x-0 duration-300">
          <button className="w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-muse-olive shadow-lg hover:bg-muse-gold hover:text-white transition-all">
            <Heart size={18} />
          </button>
          <button 
            onClick={() => setShowDetails(!showDetails)}
            className={cn(
              "w-10 h-10 rounded-full backdrop-blur-sm flex items-center justify-center shadow-lg transition-all",
              showDetails ? "bg-muse-gold text-white" : "bg-white/90 text-muse-olive hover:bg-muse-gold hover:text-white"
            )}
          >
            <Info size={18} />
          </button>
        </div>
      </div>

      <div className="p-6 flex flex-col flex-grow relative">
        <AnimatePresence mode="wait">
          {!showDetails ? (
            <motion.div
              key="main"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 10 }}
              className="flex flex-col flex-grow"
            >
              <h3 className="font-serif text-2xl text-muse-olive mb-3">{outfit.name}</h3>
              <div className="flex flex-wrap gap-2 mb-6">
                {outfit.tags.map((tag: string) => (
                  <span key={tag} className="text-[10px] tracking-widest uppercase px-3 py-1 bg-muse-gold/10 text-muse-olive rounded-sm font-bold">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="details"
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              className="space-y-4 flex flex-col flex-grow"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[9px] font-bold tracking-widest uppercase text-muse-gold">
                  <Sparkles size={12} /> Material
                </div>
                <p className="font-sans text-sm text-muse-olive leading-tight">{outfit.material || 'Artisanal Blend'}</p>
              </div>
              
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[9px] font-bold tracking-widest uppercase text-muse-gold">
                  <MapPin size={12} /> Origin
                </div>
                <p className="font-sans text-sm text-muse-olive leading-tight">{outfit.origin || 'Heritage Studio'}</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-[9px] font-bold tracking-widest uppercase text-muse-gold">
                  <Wind size={12} /> Care Rules
                </div>
                <p className="font-sans text-[11px] text-stone-500 italic leading-relaxed">{outfit.careInstructions || 'Dry clean only.'}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-auto pt-6 border-t border-muse-gold/10 flex justify-between items-center opacity-40 group-hover:opacity-100 transition-all duration-300">
          <div className="flex gap-5">
            <button className="text-stone-500 hover:text-muse-gold transition-colors">
              <Eye size={18} strokeWidth={1.5} />
            </button>
            <button 
              onClick={onEdit}
              className="text-stone-500 hover:text-muse-gold transition-colors flex items-center gap-1 group/edit"
            >
              <Edit3 size={18} strokeWidth={1.5} />
              <span className="text-[9px] uppercase tracking-widest font-bold opacity-0 group-hover/edit:opacity-100 transition-opacity">Edit Details</span>
            </button>
          </div>
          <button 
            onClick={onDelete}
            className="text-stone-400 hover:text-red-800 transition-colors"
          >
            <Trash2 size={18} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const EditOutfitModal: React.FC<{ outfit: Outfit, onClose: () => void, onSave: (updated: Outfit) => void }> = ({ outfit, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: outfit.name,
    material: outfit.material || '',
    origin: outfit.origin || '',
    careInstructions: outfit.careInstructions || '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({ ...outfit, ...formData });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-muse-olive/40 backdrop-blur-sm"
      />
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        className="relative bg-white w-full max-w-xl rounded-xl shadow-luxury overflow-hidden silk-texture"
      >
        <div className="p-10 space-y-8">
          <header className="flex justify-between items-center border-b border-muse-gold/10 pb-6">
            <h2 className="font-serif text-3xl text-muse-olive">Edit Outfit Details</h2>
            <button onClick={onClose} className="text-stone-400 hover:text-muse-olive transition-colors">
              <Plus size={24} className="rotate-45" />
            </button>
          </header>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-muse-gold uppercase tracking-widest">Garment Name</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white border border-muse-gold/20 p-4 font-sans text-muse-olive focus:border-muse-gold outline-none transition-colors rounded-sm"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-muse-gold uppercase tracking-widest font-sans flex items-center gap-2">
                    <Sparkles size={12} /> Material
                  </label>
                  <input 
                    type="text" 
                    value={formData.material}
                    placeholder="e.g. Pure Silk, Linen Blend"
                    onChange={e => setFormData({ ...formData, material: e.target.value })}
                    className="w-full bg-white border border-muse-gold/20 p-4 font-sans text-muse-olive focus:border-muse-gold outline-none transition-colors rounded-sm text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-muse-gold uppercase tracking-widest font-sans flex items-center gap-2">
                    <MapPin size={12} /> Origin
                  </label>
                  <input 
                    type="text" 
                    value={formData.origin}
                    placeholder="e.g. Jaipur, Rajasthan"
                    onChange={e => setFormData({ ...formData, origin: e.target.value })}
                    className="w-full bg-white border border-muse-gold/20 p-4 font-sans text-muse-olive focus:border-muse-gold outline-none transition-colors rounded-sm text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-muse-gold uppercase tracking-widest font-sans flex items-center gap-2">
                  <Wind size={12} /> Care Instructions
                </label>
                <textarea 
                  value={formData.careInstructions}
                  rows={3}
                  placeholder="Artisanal care recommendations..."
                  onChange={e => setFormData({ ...formData, careInstructions: e.target.value })}
                  className="w-full bg-white border border-muse-gold/20 p-4 font-sans text-muse-olive focus:border-muse-gold outline-none transition-colors rounded-sm text-sm resize-none"
                />
              </div>
            </div>

            <div className="pt-6 flex gap-4">
              <button 
                type="submit"
                className="flex-grow bg-muse-olive text-white py-4 font-sans text-[11px] font-bold uppercase tracking-widest gold-shimmer shadow-lg hover:shadow-xl transition-all rounded-sm"
              >
                Archive Changes
              </button>
              <button 
                type="button"
                onClick={onClose}
                className="px-8 border border-muse-gold/30 text-muse-olive font-sans text-[11px] font-bold uppercase tracking-widest hover:bg-muse-gold/5 transition-all rounded-sm"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </div>
  );
};

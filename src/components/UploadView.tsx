import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CloudUpload, Camera, CheckCircle, Leaf, Info, Loader2, Sparkles, Tag as TagIcon } from 'lucide-react';
import { cn } from '../lib/utils';
import { CameraView } from './CameraView';
import { auth, db, storage } from '../lib/firebase';
import { ref, uploadBytesResumable, getDownloadURL, uploadString } from 'firebase/storage';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { handleFirestoreError, OperationType } from '../lib/firestoreUtils';

export const UploadView: React.FC = () => {
  const [isUploading, setIsUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'analyzing' | 'extracting' | 'complete' | 'tryon'>('idle');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [showCamera, setShowCamera] = useState(false);
  const [category, setCategory] = useState('Ethnic');
  const [material, setMaterial] = useState('');
  const [color, setColor] = useState('');
  const [brand, setBrand] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const performRealUpload = async (imageSource: string, isDataUrl: boolean = false) => {
    if (!auth.currentUser) {
      alert("Please sign in to upload outfits.");
      return;
    }

    setIsUploading(true);
    setProgress(0);
    setUploadStatus('idle');
    setSelectedImage(imageSource);

    try {
      const storagePath = `outfits/${auth.currentUser.uid}/${Date.now()}`;
      const storageRef = ref(storage, storagePath);
      
      let uploadTask;
      if (isDataUrl) {
        // Handle camera capture or data URL
        uploadTask = uploadString(storageRef, imageSource, 'data_url');
        // Since uploadString doesn't provide progress easily via task in its simple form, 
        // we'll just simulate progress for UI feedback or use the complex task API if needed.
        // For simplicity, let's use the resumable upload for files and a simpler one for camera.
        await uploadTask;
        setProgress(100);
      } else {
        // imageSource is the file path or we handle it via file input
        // Wait, if it's from gallery, I have the File object.
        // Let's adjust simulateUpload to take the File object.
      }
    } catch (error) {
      console.error(error);
      setIsUploading(false);
    }
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !auth.currentUser) return;

    setIsUploading(true);
    setProgress(0);
    setUploadStatus('idle');

    // Create preview
    const reader = new FileReader();
    reader.onload = (event) => setSelectedImage(event.target?.result as string);
    reader.readAsDataURL(file);

    try {
      const storageRef = ref(storage, `outfits/${auth.currentUser.uid}/${Date.now()}_${file.name}`);
      const uploadTask = uploadBytesResumable(storageRef, file);

      uploadTask.on('state_changed', 
        (snapshot) => {
          const p = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          setProgress(p);
        }, 
        (error) => {
          console.error("Upload error", error);
          setIsUploading(false);
        }, 
        async () => {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          
          // AI Analysis simulation
          setUploadStatus('analyzing');
          await new Promise(r => setTimeout(r, 1500));
          
          setUploadStatus('extracting');
          await new Promise(r => setTimeout(r, 1500));

          // Save to Firestore
          const outfitData = {
            userId: auth.currentUser?.uid,
            name: material || "Untitled Creation",
            image: downloadURL,
            category: category,
            color: color,
            brand: brand,
            material: material,
            createdAt: serverTimestamp(),
            tags: ['#Heritage', '#Digitized']
          };

          try {
            await addDoc(collection(db, "outfits"), outfitData);
            setUploadStatus('complete');
          } catch (err) {
            handleFirestoreError(err, OperationType.CREATE, "outfits");
          }
        }
      );
    } catch (error) {
      console.error(error);
      setIsUploading(false);
    }
  };

  const handleCameraCapture = async (dataUrl: string) => {
    setShowCamera(false);
    if (!auth.currentUser) return;

    setIsUploading(true);
    setProgress(10);
    setUploadStatus('idle');
    setSelectedImage(dataUrl);

    try {
      const storageRef = ref(storage, `outfits/${auth.currentUser.uid}/${Date.now()}_camera.jpg`);
      
      // Convert dataUrl (base64) to Blob
      const response = await fetch(dataUrl);
      const blob = await response.blob();
      
      const uploadTask = uploadBytesResumable(storageRef, blob);

      uploadTask.on('state_changed', 
        (snapshot) => {
          const p = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
          setProgress(p);
        }, 
        (error) => {
          console.error("Camera upload error", error);
          setIsUploading(false);
        }, 
        async () => {
          const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
          
          // AI Analysis simulation
          setUploadStatus('analyzing');
          await new Promise(r => setTimeout(r, 1500));
          
          setUploadStatus('extracting');
          await new Promise(r => setTimeout(r, 1500));

          const outfitData = {
            userId: auth.currentUser?.uid,
            name: material || "Camera Capture",
            image: downloadURL,
            category: category,
            color: color,
            brand: brand,
            material: material,
            createdAt: serverTimestamp(),
            tags: ['#Camera', '#Heritage']
          };

          try {
            await addDoc(collection(db, "outfits"), outfitData);
            setUploadStatus('complete');
          } catch (err) {
            handleFirestoreError(err, OperationType.CREATE, "outfits");
          }
        }
      );
    } catch (error) {
      console.error(error);
      setIsUploading(false);
    }
  };

  const simulateUpload = (imageSource?: string) => {
    // Legacy fallback or simulation
    setIsUploading(true);
    setProgress(0);
    setUploadStatus('idle');
    setSelectedImage(imageSource || "https://lh3.googleusercontent.com/aida-public/AB6AXuDPPLoA9yf8cu_4Ca1kVm4SGh-TOdtDXyaSVlJ2nwOGPgW6dcUoON-fCtV2p0b4HnUkgsE7a8jr4qIVGRaFS9pwk8lqJsyEcYrU14ieGrHED5Op62Oj-eX6p-c4d8P2y062b__o2fMK2w8JbjAyhNlvnb5VGaoO_0Do3Zo5ziZjvieaN4sc4APzxbzfkkuR7oume0bRvcfdrZM_CtsN5GO-7yMOjvZNe_EqEKccLAvoVC2WbnS7e6SMud1oU4Z0fF2pEAMM0Bu-FZM");

    // Step 1: Uploading
    let currentProgress = 0;
    const interval = setInterval(() => {
      currentProgress += Math.random() * 20;
      if (currentProgress >= 100) {
        currentProgress = 100;
        clearInterval(interval);
        
        // Step 2: Analyzing with AI
        setUploadStatus('analyzing');
        setTimeout(() => {
          setUploadStatus('extracting');
          setTimeout(() => {
            setUploadStatus('complete');
          }, 1500);
        }, 1500);
      }
      setProgress(currentProgress);
    }, 300);
  };

  const resetUpload = () => {
    setIsUploading(false);
    setProgress(0);
    setUploadStatus('idle');
    setSelectedImage(null);
  };

  return (
    <div className="pt-24 px-10 max-w-[1280px] mx-auto pb-20 relative overflow-hidden">
      <section className="mb-20 text-center space-y-4">
        <h1 className="font-serif text-6xl text-muse-olive tracking-tight">Curate Your Muse</h1>
        <p className="font-sans text-xl text-on-surface-variant max-w-2xl mx-auto italic font-light">
          Digitize your physical wardrobe to unlock the power of MuseFit's AI-driven artisanal styling.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-4 space-y-10">
            <div className="bg-surface-container-low p-10 border border-muse-gold/10 shadow-sm relative overflow-hidden silk-texture rounded-sm">
              <div className="relative z-10 space-y-8">
                <label className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-muse-gold block">1. Select Category</label>
                <div className="flex flex-col gap-3">
                  {['Top', 'Bottom', 'Footwear', 'Ethnic', 'Accessories'].map((cat) => (
                    <CategoryButton 
                      key={cat} 
                      label={cat} 
                      isActive={category === cat} 
                      onClick={() => setCategory(cat)}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="bg-surface-container-low p-10 border border-muse-gold/10 shadow-sm rounded-sm space-y-8">
              <label className="font-sans text-[10px] font-bold uppercase tracking-[0.2em] text-muse-gold block">2. Garment Details</label>
              <div className="space-y-10">
                <MinimalInput 
                  placeholder="Material (e.g., Kanjeevaram Silk)" 
                  value={material}
                  onChange={(e) => setMaterial(e.target.value)}
                />
                <MinimalInput 
                  placeholder="Color Palette" 
                  value={color}
                  onChange={(e) => setColor(e.target.value)}
                />
                <MinimalInput 
                  placeholder="Brand / Origin" 
                  value={brand}
                  onChange={(e) => setBrand(e.target.value)}
                />
                <div className="flex flex-wrap gap-2">
                  <Tag label="#Sustainable" />
                  <Tag label="#Heritage" />
                </div>
              </div>
            </div>
          </div>

        <div className="lg:col-span-8">
          <div className="h-full min-h-[600px] bg-surface-container/50 p-10 border-[1.5px] border-dotted border-muse-gold/40 flex flex-col items-center justify-center text-center group transition-all duration-500 hover:border-muse-gold hover:shadow-xl relative rounded-xl silk-texture overflow-hidden">
            <AnimatePresence mode="wait">
              {!isUploading ? (
                <motion.div 
                  key="dropzone"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.05 }}
                  className="relative z-10 max-w-md space-y-10"
                >
                  <motion.div 
                    whileHover={{ scale: 1.1 }}
                    className="w-24 h-24 mx-auto flex items-center justify-center rounded-full bg-secondary-container/20"
                  >
                    <CloudUpload className="text-muse-gold" size={48} strokeWidth={1} />
                  </motion.div>
                  <div className="space-y-4">
                    <h2 className="font-serif text-4xl text-muse-olive">Release your creation here</h2>
                    <p className="font-sans text-on-surface-variant leading-relaxed">
                      Drag and drop your high-resolution garment imagery or select from your local library.
                    </p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <input 
                      type="file" 
                      ref={fileInputRef} 
                      className="hidden" 
                      accept="image/*"
                      onChange={handleFileUpload}
                    />
                    <button 
                      onClick={() => fileInputRef.current?.click()}
                      className="bg-muse-olive text-white px-10 py-4 font-sans text-[10px] font-bold uppercase tracking-widest gold-shimmer shadow-lg hover:scale-105 active:scale-95 transition-all"
                    >
                      Choose Files
                    </button>
                    <button 
                      onClick={() => setShowCamera(true)}
                      className="border border-muse-olive text-muse-olive px-10 py-4 font-sans text-[10px] font-bold uppercase tracking-widest hover:bg-muse-olive hover:text-white transition-all flex items-center justify-center gap-2"
                    >
                      <Camera size={16} /> Open Camera
                    </button>
                  </div>
                  <p className="text-[9px] uppercase tracking-[0.3em] text-stone-400 font-bold">Supported: JPG, PNG, WEBP (Max 20MB)</p>
                </motion.div>
              ) : (
                <motion.div 
                  key="progress"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="relative z-10 w-full max-w-lg space-y-12"
                >
                  {uploadStatus !== 'tryon' && (
                    <>
                      <div className="flex flex-col items-center space-y-6">
                        <div className="relative">
                          <motion.div 
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                            className="w-32 h-32 rounded-full border border-muse-gold/20 border-t-muse-gold"
                          />
                          <div className="absolute inset-0 flex items-center justify-center">
                            {uploadStatus === 'complete' ? (
                              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                                <CheckCircle size={48} className="text-muse-gold" strokeWidth={1} />
                              </motion.div>
                            ) : (
                              <span className="font-serif text-3xl text-muse-olive">{Math.round(progress)}%</span>
                            )}
                          </div>
                        </div>
                        
                        <div className="space-y-2">
                           <h3 className="font-serif text-3xl text-muse-olive">
                            {uploadStatus === 'idle' && "Digitizing Heritage..."}
                            {uploadStatus === 'analyzing' && "Neural Stylist Analysis..."}
                            {uploadStatus === 'extracting' && "Extracting Artisanal Details..."}
                            {uploadStatus === 'complete' && "Ensemble Archived."}
                           </h3>
                           <p className="font-sans text-xs text-muse-gold uppercase tracking-[0.3em] font-bold shimmer-text">
                            {uploadStatus === 'idle' && "Mapping fabric texture and silhouette"}
                            {uploadStatus === 'analyzing' && "Identifying artisanal origins and patterns"}
                            {uploadStatus === 'extracting' && "Syncing care instructions and tags"}
                            {uploadStatus === 'complete' && "Ready for MuseFit styling"}
                           </p>
                        </div>
                      </div>

                      <div className="space-y-4">
                        <div className="h-[1px] w-full bg-muse-gold/10 relative overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            className="absolute inset-y-0 left-0 bg-muse-gold gold-shimmer"
                          />
                        </div>
                        
                        <div className="flex justify-between items-center text-[9px] font-bold uppercase tracking-widest text-stone-400">
                          <span>Status: {uploadStatus.toUpperCase()}</span>
                          <div className="flex gap-4">
                            <span className={cn(uploadStatus !== 'idle' && "text-muse-gold")}>Upload</span>
                            <span className={cn(uploadStatus === 'analyzing' || uploadStatus === 'extracting' || uploadStatus === 'complete' ? "text-muse-gold" : "")}>Analyze</span>
                            <span className={cn(uploadStatus === 'complete' && "text-muse-gold")}>Vault</span>
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  {uploadStatus === 'complete' && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="space-y-8"
                    >
                      <div className="flex items-center justify-center gap-2 text-muse-olive font-serif italic text-lg bg-muse-beige/50 py-4 px-8 rounded-full border border-muse-gold/20">
                        <Sparkles size={20} className="text-muse-gold" /> Success. Your garment has been digitized.
                      </div>
                      
                      <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button 
                          onClick={() => setUploadStatus('tryon')}
                          className="bg-muse-gold text-white px-12 py-5 font-sans text-[10px] font-bold uppercase tracking-widest gold-shimmer shadow-2xl flex items-center gap-3 hover:scale-105 transition-transform"
                        >
                          <Sparkles size={16} /> Initiate Virtual Try-On
                        </button>
                        <button 
                          onClick={resetUpload}
                          className="border border-muse-olive text-muse-olive px-10 py-5 font-sans text-[10px] font-bold uppercase tracking-widest hover:bg-muse-olive hover:text-white transition-all"
                        >
                          Done
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {uploadStatus === 'tryon' && (
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="w-full max-w-4xl space-y-10"
                    >
                      <div className="flex items-center justify-between">
                        <div className="text-left">
                          <span className="text-[10px] font-bold text-muse-gold uppercase tracking-[0.3em] block mb-1">AI Visualization</span>
                          <h3 className="font-serif text-3xl text-muse-olive">Virtual Try-On Result</h3>
                        </div>
                        <button 
                          onClick={() => setUploadStatus('complete')}
                          className="text-muse-gold font-sans text-[10px] font-bold uppercase tracking-widest hover:opacity-70 transition-opacity"
                        >
                          Back to Summary
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-white p-4 border border-muse-gold/10 shadow-sm rounded-sm">
                          <span className="text-[9px] font-bold text-stone-400 uppercase tracking-widest block mb-4">Original Garment</span>
                          <div className="aspect-[3/4] overflow-hidden rounded-sm">
                            <img 
                              src={selectedImage || ''} 
                              className="w-full h-full object-cover grayscale-[20%]" 
                              alt="Garment"
                            />
                          </div>
                        </div>
                        <div className="bg-white p-4 border border-muse-gold/10 shadow-xl rounded-sm relative overflow-hidden">
                          <span className="text-[9px] font-bold text-muse-gold uppercase tracking-widest block mb-4">MuseFit AI Visualization</span>
                          <div className="aspect-[3/4] overflow-hidden rounded-sm relative group">
                            <img 
                              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCHXm92f7V8zLd7N8f5j6_uVqH7_x7BwUfH7CgE7B7V8zLd7N8f5j6_uVqH7_x7BwUfH7CgE7B7V8zLd7N8f" 
                              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" 
                              alt="Model Try-On"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-muse-olive/40 to-transparent" />
                            <div className="absolute bottom-4 left-4 right-4">
                                <div className="bg-white/90 backdrop-blur-md p-4 rounded-sm border border-muse-gold/10">
                                    <p className="font-serif text-sm text-muse-olive italic">"Fabric flow and silhouette mapped to model morphology."</p>
                                </div>
                            </div>
                          </div>
                          <div className="absolute top-2 right-2 flex gap-1">
                             <div className="w-1.5 h-1.5 rounded-full bg-muse-gold animate-pulse" />
                             <div className="w-1.5 h-1.5 rounded-full bg-muse-gold animate-pulse delay-75" />
                          </div>
                        </div>
                      </div>

                      <div className="flex justify-center gap-4">
                        <button className="bg-muse-olive text-white px-10 py-4 font-sans text-[10px] font-bold uppercase tracking-widest hover:bg-muse-olive/90 transition-all shadow-lg">
                          Save to Lookbook
                        </button>
                        <button className="border border-muse-gold text-muse-gold px-10 py-4 font-sans text-[10px] font-bold uppercase tracking-widest hover:bg-muse-gold hover:text-white transition-all">
                          Share Preview
                        </button>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <section className="mt-32">
        <div className="flex justify-between items-end mb-12 border-b border-muse-gold/10 pb-6">
          <div>
            <span className="font-sans text-[10px] font-bold text-muse-gold uppercase tracking-[0.4em] mb-2 block">Archive</span>
            <h3 className="font-serif text-4xl text-muse-olive">Recent Additions</h3>
          </div>
          <button className="font-sans text-[10px] font-bold uppercase tracking-widest text-stone-500 hover:text-muse-olive border-b border-transparent hover:border-muse-olive transition-all pb-1 mb-1">
            View Full Wardrobe
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <RecentCard 
            title="Silk Nehru Jacket" 
            meta="Ethnic • Gold Accent" 
            img="https://lh3.googleusercontent.com/aida-public/AB6AXuBdx3djH7zTpFD2BkWGP01M8wFv3NMHfT8VGTMAeAvIheRfhV6mrRL3cQSKYrSIf8Ju9FAJ4ZyFNQk5E0xHhkT9vz3J_l-LdhR-8upLkJA36HV2T23P9eZvVGYegltZRc3OO0BJW7VF-QQQWqzKm3AWR4MQdQFTu63znmHwD-eu7ItJ5MirI5nXpwS4SI0pyq3tYPuCf9SjOfNvdRFpxrBx3RNEiZxYA3SwF3yIRTX13drTDNMLj6kar2UXf4yQuwHLSPqOzSimytY" 
          />
          <RecentCard 
            title="Tailored Wool Coat" 
            meta="Top • Deep Olive" 
            img="https://lh3.googleusercontent.com/aida-public/AB6AXuDPPLoA9yf8cu_4Ca1kVm4SGh-TOdtDXyaSVlJ2nwOGPgW6dcUoON-fCtV2p0b4HnUkgsE7a8jr4qIVGRaFS9pwk8lqJsyEcYrU14ieGrHED5Op62Oj-eX6p-c4d8P2y062b__o2fMK2w8JbjAyhNlvnb5VGaoO_0Do3Zo5ziZjvieaN4sc4APzxbzfkkuR7oume0bRvcfdrZM_CtsN5GO-7yMOjvZNe_EqEKccLAvoVC2WbnS7e6SMud1oU4Z0fF2pEAMM0Bu-FZM" 
          />
          <RecentCard 
            title="Tan Leather Loafers" 
            meta="Footwear • Mahogany" 
            img="https://lh3.googleusercontent.com/aida-public/AB6AXuA3zxlPwcf7lJSzIOUtJqyDesvkR2gEKc3hYQY4mj_8GrvxmowDTvey1bb-p4k9Xw99SkwKV2zXwYuyXsyAdvdlvIiU8caSiWvPhOUilwFrppQtwwY8LGQmh-k9T8bkeFCJZpkK0ZD8xwNAnp6_MHpWULYJvmuaU6ohRsCLvUqGVzYG35ytxUYMuJHagnfnKpLsEWX3wuhucfg7NJ8LS5vC_n5u9spQAYSfcCegkrpvQ6HsL6P-371TsxGN3N036CVt7ALJ7KKoszw" 
          />
          <RecentCard 
            title="Linen Zari Saree" 
            meta="Ethnic • Dusty Rose" 
            img="https://lh3.googleusercontent.com/aida-public/AB6AXuCbQ3ZrmOX8ExY9WMW0HS1kEe_6-uR8EUAk-z-hpZtF4A_9Si7SJTSaDTnHB7CgENP_yOAl2elz9Dg-f6YPwR8JcC_TV2D8D7tE2YUpm_9vJKqb4XVWJv8oV69jY88uLRmUrWlPuF_x5xYImbqmFtgZsQ0G8IkQNVo83ky9zdQ1F4ZuP4eufw-z_NMUh5JNBO8kTfAWdin-Bat0FuXf2mHGuV5i0xj6ijgMOdrmAuPwrtoZ0KvY8Dz4tSR-zyMJ7F1VLwia6lcBfwQ" 
          />
        </div>
      </section>

      <AnimatePresence>
        {showCamera && (
          <CameraView 
            onClose={() => setShowCamera(false)} 
            onCapture={handleCameraCapture} 
          />
        )}
      </AnimatePresence>
    </div>
  );
};

const CategoryButton: React.FC<{ label: string, isActive?: boolean, onClick: () => void }> = ({ label, isActive, onClick }) => (
  <button 
    onClick={onClick}
    className={cn(
      "flex justify-between items-center w-full px-6 py-5 border transition-all text-xs font-bold uppercase tracking-widest rounded-sm outline-none",
      isActive 
        ? "bg-white border-muse-gold text-muse-olive shadow-sm" 
        : "border-outline-variant text-stone-400 hover:border-muse-gold/40 hover:text-stone-600"
    )}
  >
    {label} {isActive && <CheckCircle size={16} className="text-muse-gold" />}
  </button>
);

const MinimalInput: React.FC<{ placeholder: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }> = ({ placeholder, value, onChange }) => (
  <input 
      type="text" 
      value={value}
      onChange={onChange}
      className="w-full bg-transparent border-b border-stone-200 py-3 font-sans text-sm italic text-muse-olive focus:outline-none focus:border-muse-gold transition-colors"
      placeholder={placeholder}
    />
);

const Tag: React.FC<{ label: string }> = ({ label }) => (
  <span className="px-5 py-2 bg-surface-container text-[9px] font-bold uppercase tracking-wider text-muse-olive border border-outline-variant/30 rounded-sm">
    {label}
  </span>
);

const RecentCard: React.FC<{ title: string, meta: string, img: string }> = ({ title, meta, img }) => (
  <motion.div whileHover={{ y: -10 }} className="group cursor-pointer">
    <div className="aspect-[3/4] bg-surface-container overflow-hidden relative rounded-sm shadow-sm transition-all duration-500 group-hover:shadow-2xl">
      <img src={img} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0" alt={title} />
      <div className="absolute inset-0 bg-muse-olive/10 opacity-0 group-hover:opacity-100 transition-opacity" />
    </div>
    <div className="mt-6 space-y-1">
      <h4 className="font-sans text-sm font-bold text-muse-olive uppercase tracking-wide">{title}</h4>
      <p className="font-sans text-[10px] text-stone-400 uppercase tracking-widest">{meta}</p>
    </div>
  </motion.div>
);

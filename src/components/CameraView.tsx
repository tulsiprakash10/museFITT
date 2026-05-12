import React, { useRef, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { X, Camera, RefreshCw, Image as ImageIcon } from 'lucide-react';

interface CameraViewProps {
  onClose: () => void;
  onCapture: (imageData: string) => void;
}

export const CameraView: React.FC<CameraViewProps> = ({ onClose, onCapture }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [facingMode, setFacingMode] = useState<'environment' | 'user'>('environment');
  const [stream, setStream] = useState<MediaStream | null>(null);

  const startCamera = async (mode: 'environment' | 'user') => {
    try {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }

      const newStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: mode },
        audio: false
      });

      setStream(newStream);
      if (videoRef.current) {
        videoRef.current.srcObject = newStream;
      }
    } catch (error) {
      console.error("Camera Error:", error);
      alert("Camera access denied or not supported.");
    }
  };

  useEffect(() => {
    startCamera(facingMode);
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
      }
    };
  }, [facingMode]);

  const toggleCamera = () => {
    setFacingMode(prev => prev === 'environment' ? 'user' : 'environment');
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg');
        onCapture(dataUrl);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black overflow-hidden flex flex-col">
      {/* CAMERA CONTAINER */}
      <div className="relative flex-grow overflow-hidden bg-black">
        <video 
          ref={videoRef} 
          autoPlay 
          playsInline 
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* GRAIN EFFECT */}
        <div className="absolute inset-0 opacity-[0.08] pointer-events-none z-10" style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/asfalt-dark.png')" }} />

        {/* FILM BORDERS */}
        {/* LEFT BORDER */}
        <div className="absolute left-0 top-0 w-12 sm:w-[60px] h-full bg-black border-r border-white/10 z-20 overflow-hidden">
          <div className="absolute text-[#ffb347] text-[10px] sm:text-xs font-bold whitespace-nowrap tracking-[3px] -rotate-90 origin-center top-[150px] -left-10">
            KODAK PORTRA 400
          </div>
          <div className="absolute text-[#ffb347] text-[10px] sm:text-xs font-bold whitespace-nowrap tracking-[3px] -rotate-90 origin-center bottom-[150px] -left-10">
            KODAK PORTRA 400
          </div>
        </div>

        {/* RIGHT BORDER */}
        <div className="absolute right-0 top-0 w-12 sm:w-[60px] h-full bg-black border-l border-white/10 z-20 flex flex-col justify-around items-center text-[#ffb347] font-bold text-sm sm:text-lg">
          <div>▲</div>
          <div>▲</div>
          <div>2</div>
          <div>▲</div>
          <div>▲</div>
        </div>

        {/* GUIDES */}
        <div className="absolute left-1/2 top-0 w-[1px] h-full bg-white/20 z-10" />
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/20 z-10" />

        {/* TOP BAR */}
        <div className="absolute top-6 left-16 right-16 flex justify-between items-center z-30">
          <button 
            onClick={onClose}
            className="bg-black/50 text-white p-3 rounded-full backdrop-blur-md hover:bg-black/70 transition-all border border-white/10"
          >
            <X size={20} />
          </button>
          <div className="bg-black/50 text-white px-5 py-2 rounded-full backdrop-blur-md font-sans text-xs font-bold tracking-widest uppercase border border-white/10">
            MuseFit Studio
          </div>
        </div>

        {/* BOTTOM CONTROLS */}
        <div className="absolute bottom-10 left-0 right-0 flex justify-around items-center z-30">
          <button className="w-14 h-14 rounded-2xl bg-white/10 text-white flex items-center justify-center backdrop-blur-md border border-white/10 hover:bg-white/20 transition-all">
            <ImageIcon size={24} />
          </button>

          <button 
            onClick={capturePhoto}
            className="w-20 h-20 sm:w-[90px] sm:h-[90px] rounded-full border-4 border-white flex items-center justify-center group active:scale-90 transition-transform"
          >
            <div className="w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-full bg-white group-hover:scale-95 transition-transform" />
          </button>

          <button 
            onClick={toggleCamera}
            className="w-14 h-14 rounded-2xl bg-white/10 text-white flex items-center justify-center backdrop-blur-md border border-white/10 hover:bg-white/20 transition-all"
          >
            <RefreshCw size={24} />
          </button>
        </div>
      </div>

      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
};

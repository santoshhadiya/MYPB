import React, { useState, useRef, useEffect } from 'react';
import { Heart, X, ChevronLeft, ChevronRight, Volume2, VolumeX, Share2, Play, Pause } from 'lucide-react';

import reel1 from "../../assets/snip-reel-1.mp4";
import reel2 from "../../assets/snip-reel-2.mp4";
import reel4 from "../../assets/snip-reel-4.mp4";
import reel5 from "../../assets/snip-reel-5.mp4";
import reel6 from "../../assets/snip-reel-6.mp4";
import reel7 from "../../assets/snip-reel-7.mp4";
import reel8 from "../../assets/snip-reel-8.mp4";
import reel9 from "../../assets/snip-reel-9.mp4";
import reel10 from "../../assets/snip-reel-10.mp4";
import reel11 from "../../assets/snip-reel-11.mp4";


import fullReel1 from "../../assets/reel-snip-full-1.mp4";
import fullReel2 from "../../assets/reel-snip-full-2.mp4";
import fullReel4 from "../../assets/reel-snip-full-4.mp4";
import fullReel5 from "../../assets/reel-snip-full-5.mp4";
import fullReel6 from "../../assets/reel-snip-full-6.mp4";
import fullReel7 from "../../assets/reel-snip-full-7.mp4";
import fullReel8 from "../../assets/reel-snip-full-8.mp4";
import fullReel9 from "../../assets/reel-snip-full-9.mp4";
import fullReel10 from "../../assets/reel-snip-full-10.mp4";
import fullReel11 from "../../assets/reel-snip-full-11.mp4";


const reels_data = [reel1, reel2, reel4, reel5, reel6, reel7, reel8, reel9, reel10, reel11];
const full_reels_data = [fullReel1, fullReel2, fullReel4, fullReel5, fullReel6, fullReel7, fullReel8, fullReel9, fullReel10, fullReel11];




const carouselReels = [...reels_data, ...reels_data];

const Snip_reel = () => {
  const [activeReelIndex, setActiveReelIndex] = useState(null); 
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef(null);

  // Handle opening the modal
  const openReel = (index) => {

    const originalIndex = index % reels_data.length;
    setActiveReelIndex(originalIndex);
    setIsPlaying(true);
    setIsMuted(false);
  };

  // Handle closing the modal
  const closeReel = () => {
    setActiveReelIndex(null);
    setIsPlaying(false);
  };

  // Navigation Handlers
  const nextReel = (e) => {
    e?.stopPropagation();
    setActiveReelIndex((prev) => (prev + 1) % full_reels_data.length);
    setIsPlaying(true);
  };

  const prevReel = (e) => {
    e?.stopPropagation();
    setActiveReelIndex((prev) => (prev - 1 + full_reels_data.length) % full_reels_data.length);
    setIsPlaying(true);
  };

  // Video Controls
  const togglePlay = (e) => {
    e?.stopPropagation();
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const toggleMute = (e) => {
    e?.stopPropagation();
    setIsMuted(!isMuted);
  };

  const shareReel = async (e) => {
    e?.stopPropagation();
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Check out this reel!',
          text: 'Watch this amazing moment on MYPB.',
          url: window.location.href,
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      // Fallback for browsers that don't support navigator.share
      navigator.clipboard.writeText(window.location.href);
      // In a real app, you might show a toast notification here
      console.log("Link copied to clipboard!"); 
    }
  };

  // Reset video state when changing reels
  useEffect(() => {
    if (videoRef.current) {
        videoRef.current.currentTime = 0;
        if(isPlaying) videoRef.current.play().catch(e => console.log("Autoplay prevented", e));
    }
  }, [activeReelIndex]);

  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600&family=Inter:wght@400;500;600;700&display=swap');
          .font-heading { font-family: 'Fredoka', sans-serif; }
          .font-body { font-family: 'Inter', sans-serif; }
          
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          
          .animate-infinite-scroll {
            display: flex;
            width: max-content;
            animation: scroll 40s linear infinite; 
          }
          
          .animate-infinite-scroll:hover {
            animation-play-state: paused;
          }

          /* Hide scrollbar logic if needed */
          .no-scrollbar::-webkit-scrollbar { display: none; }
          .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        `}
      </style>

      <section className="py-20 bg-white border-t border-gray-100 overflow-hidden">
        <div className="w-full">
            
            {/* Header */}
            <div className="text-center mb-12 px-6 max-w-7xl mx-auto">
                
                <h1 className="text-4xl md:text-5xl font-heading font-semibold text-gray-900">
                    The Word Has <span className="text-red-600 decoration-red-200 underline decoration-wavy underline-offset-4">Spread</span>
                </h1>
            </div>

            {/* Marquee Container */}
            <div className="relative w-full">
                <div className="absolute left-0 top-0 bottom-0 w-12 md:w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-12 md:w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

                <div className="animate-infinite-scroll gap-6 px-6">
                    {carouselReels.map((videoSrc, index) => (
                        <div 
                            key={index} 
                            className="relative flex-shrink-0 cursor-pointer group"
                            onClick={() => openReel(index)}
                        >
                            <div className="w-[240px] h-[420px] rounded-3xl overflow-hidden bg-gray-100 border-4 border-white shadow-lg shadow-gray-200 ring-1 ring-gray-100 transform transition-transform duration-300 hover:scale-[1.02]">
                                <video 
                                    src={videoSrc} 
                                    className="w-full h-full object-cover"
                                    loop 
                                    autoPlay 
                                    muted 
                                    playsInline 
                                    preload='none'
                                />
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                                    <div className="opacity-0 group-hover:opacity-100 transform scale-75 group-hover:scale-100 transition-all duration-300 bg-white/20 backdrop-blur-sm p-4 rounded-full">
                                        <Play fill="white" className="text-white" size={32} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
      </section>

      {/* FULL SCREEN REEL MODAL */}
      {activeReelIndex !== null && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            
            {/* Blurred Backdrop */}
            <div 
                className="absolute inset-0 bg-black/80 backdrop-blur-xl transition-opacity duration-300"
                onClick={closeReel}
            />

            {/* Close Button (Top Right) */}
            <button 
                onClick={closeReel}
                className="absolute top-6 right-6 z-50 text-white/80 hover:text-white bg-black/20 hover:bg-black/40 backdrop-blur-md p-2 rounded-full transition-all"
            >
                <X size={32} />
            </button>

            {/* Navigation Buttons (Desktop) */}
            <button 
                onClick={prevReel}
                className="hidden md:flex absolute left-8 z-50 text-white/70 hover:text-white hover:scale-110 transition-all bg-black/20 p-3 rounded-full backdrop-blur-sm"
            >
                <ChevronLeft size={40} />
            </button>
            <button 
                onClick={nextReel}
                className="hidden md:flex absolute right-8 z-50 text-white/70 hover:text-white hover:scale-110 transition-all bg-black/20 p-3 rounded-full backdrop-blur-sm"
            >
                <ChevronRight size={40} />
            </button>


            {/* Player Container */}
            <div className="relative w-full max-w-[400px] h-[80vh] md:h-[85vh] bg-black rounded-3xl overflow-hidden shadow-2xl ring-1 ring-white/10 animate-in zoom-in-95 duration-300">
                
                {/* Video */}
                <video 
                    ref={videoRef}
                    src={full_reels_data[activeReelIndex]} 
                    className="w-full h-full object-cover"
                    loop 
                    playsInline 
                    muted={isMuted}
                    onClick={togglePlay}
                />

                {/* Controls Overlay */}
                <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-6">
                    
                    {/* Top Bar */}
                    <div className="flex justify-between items-start pointer-events-auto">
                        <button 
                            onClick={toggleMute}
                            className="bg-black/20 backdrop-blur-md p-2.5 rounded-full text-white hover:bg-black/40 transition-colors"
                        >
                            {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                        </button>
                        <button 
                            onClick={shareReel}
                            className="bg-black/20 backdrop-blur-md p-2.5 rounded-full text-white hover:bg-black/40 transition-colors"
                        >
                            <Share2 size={20} />
                        </button>
                    </div>

                    {/* Center Play Icon (Only shows when paused) */}
                    {!isPlaying && (
                         <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <div className="bg-black/30 backdrop-blur-sm p-5 rounded-full text-white">
                                <Play size={40} fill="white" />
                            </div>
                         </div>
                    )}

                    {/* Bottom Info / Controls */}
                    <div className="pointer-events-auto pb-4">
                        {/* Progress bar placeholder could go here */}
                        <div className="flex items-center justify-between mt-4 md:hidden">
                            <button onClick={prevReel} className="p-2 text-white/80"><ChevronLeft size={32}/></button>
                            <button onClick={togglePlay} className="p-2 text-white">
                                {isPlaying ? <Pause size={32} fill="white" /> : <Play size={32} fill="white"/>}
                            </button>
                            <button onClick={nextReel} className="p-2 text-white/80"><ChevronRight size={32}/></button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      )}
    </>
  )
}

export default Snip_reel;
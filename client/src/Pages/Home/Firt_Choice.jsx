import React from 'react';
import { Heart } from 'lucide-react';


import PB_img1 from "../../assets/PB-Lover-1.avif";
import PB_img2 from "../../assets/PB-Lover-2.avif";
import PB_img3 from "../../assets/PB-Lover-3.avif";
import PB_img4 from "../../assets/PB-Lover-4.avif";
import PB_img5 from "../../assets/PB-Lover-5.avif";
import PB_img6 from "../../assets/PB-Lover-6.avif";
import PB_img7 from "../../assets/PB-Lover-7.avif";
import PB_img8 from "../../assets/PB-Lover-8.avif";
import PB_img9 from "../../assets/PB-Lover-9.avif";
import PB_img10 from "../../assets/PB-Lover-10.avif";
import PB_img11 from "../../assets/PB-Lover-11.avif";
import PB_img12 from "../../assets/PB-Lover-12.avif";
import PB_img13 from "../../assets/PB-Lover-13.avif";
import PB_img14 from "../../assets/PB-Lover-14.avif";

const PB_img_data = [
  PB_img1, PB_img2, PB_img3, PB_img4, PB_img5, PB_img6, PB_img7,
  PB_img8, PB_img9, PB_img10, PB_img11, PB_img12, PB_img13, PB_img14
];

const row1 = PB_img_data.slice(0, 7);
const row2 = PB_img_data.slice(7, 14);

const marqueeRow1 = [...row1, ...row1, ...row1]; 
const marqueeRow2 = [...row2, ...row2, ...row2];

const Firt_Choice = () => {
  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');
          .font-heading { font-family: 'Fredoka', sans-serif; }
          .font-body { font-family: 'Inter', sans-serif; }

          @keyframes scroll-left {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          @keyframes scroll-right {
            0% { transform: translateX(-50%); }
            100% { transform: translateX(0); }
          }

          .animate-scroll-left {
            animation: scroll-left 30s linear infinite;
          }
          .animate-scroll-right {
            animation: scroll-right 30s linear infinite;
          }
          
          /* Pause on hover */
          .marquee-container:hover .animate-scroll-left,
          .marquee-container:hover .animate-scroll-right {
            animation-play-state: paused;
          }
        `}
      </style>

      <section className="py-20 bg-white overflow-hidden">
        
        {/* Title Section */}
        <div className="title text-center mb-12 px-6">
          <h1 className="text-4xl md:text-6xl font-heading font-bold mb-3">
            <span className="text-red-600">PB Lover</span>{' '}
            <span className="text-gray-900">First Choice!</span>
          </h1>
          <div className="flex items-center justify-center gap-2 text-gray-600 mt-4">
             <p className="font-body text-lg font-medium">
               India's First & Highest Protein Peanut Butter Powder
             </p>
          </div>
        </div>

        {/* Image Slides */}
        <div className="img-slide space-y-8 marquee-container">
          
          {/* Row 1: Right to Left */}
          <div className="right-to-left overflow-hidden relative">
             <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
             <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
             
             <div className="animate-scroll-left flex gap-6 w-max px-6">
                {marqueeRow1.map((img, index) => (
                  <div key={`r1-${index}`} className="relative group">
                    <img 
                      src={img} 
                      alt={`PB Lover ${index}`}
                      className="w-48 h-48 md:w-64 md:h-64 object-cover rounded-3xl shadow-lg border-4 border-white ring-1 ring-gray-100 transition-transform duration-300 group-hover:scale-105 group-hover:shadow-red-200"
                    />
                  </div>
                ))}
             </div>
          </div>

          {/* Row 2: Left to Right (Reverse) */}
          <div className="left-to-right overflow-hidden relative">
             <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
             <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

             <div className="animate-scroll-right flex gap-6 w-max px-6">
                {marqueeRow2.map((img, index) => (
                  <div key={`r2-${index}`} className="relative group">
                    <img 
                      src={img} 
                      alt={`PB Lover ${index}`}
                      className="w-48 h-48 md:w-64 md:h-64 object-cover rounded-3xl shadow-lg border-4 border-white ring-1 ring-gray-100 transition-transform duration-300 group-hover:scale-105 group-hover:shadow-red-200"
                    />
                  </div>
                ))}
             </div>
          </div>

        </div>
      </section>
    </>
  );
};

export default Firt_Choice;
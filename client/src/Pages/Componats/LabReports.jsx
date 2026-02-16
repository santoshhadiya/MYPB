import React, { useState } from 'react';
import { X, ZoomIn, FileCheck, ShieldCheck } from 'lucide-react';


import report1 from "../../assets/report1.webp";
import report2 from "../../assets/report2.webp";
import report4 from "../../assets/report4.webp";
import report5 from "../../assets/report5.webp";
import report6 from "../../assets/report6.webp";
import report7 from "../../assets/report7.webp";
const lab_reports = [report1, report2, report4, report5, report6, report7];


const LabReports = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap');
          .font-heading { font-family: 'Fredoka', sans-serif; }
          .font-body { font-family: 'Inter', sans-serif; }
        `}
      </style>

      <section className="bg-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 text-black px-4 py-1.5 rounded-full mb-4">
              <ShieldCheck size={16} />
              <span className="text-xs font-bold uppercase tracking-wider">Certified Quality</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-6">
              Transparency is our Promise
            </h2>
            <p className="font-body text-gray-600 text-lg leading-relaxed">
              We believe you have the right to know exactly what goes into your body. 
              Here are our latest lab reports verifying our protein content, purity, and safety standards.
            </p>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {lab_reports.map((report, index) => (
              <div 
                key={index}
                className="group relative bg-gray-50 rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedImage(report)}
              >
                {/* Image Container */}
                <div className="aspect-[3/4] overflow-hidden">
                  <img 
                    src={report} 
                    alt={`Lab Report ${index + 1}`} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>

                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-white text-gray-900 px-6 py-3 rounded-full font-heading font-bold flex items-center gap-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <ZoomIn size={18} /> View Report
                  </div>
                </div>

                {/* Caption (Optional) */}
                <div className="absolute bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm p-4 border-t border-gray-100 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <div className="flex items-center gap-2 text-gray-700">
                    <FileCheck size={16} className="text-green-600" />
                    <span className="font-body text-sm font-medium">Verified Document {index + 1}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white/70 hover:text-white transition-colors bg-white/10 p-2 rounded-full"
            onClick={() => setSelectedImage(null)}
          >
            <X size={32} />
          </button>
          
          <img 
            src={selectedImage} 
            alt="Full Report" 
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking image
          />
        </div>
      )}
    </>
  );
};

export default LabReports;
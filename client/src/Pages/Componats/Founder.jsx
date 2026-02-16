import React from 'react';
import { Quote } from 'lucide-react';

const Founder = () => {
  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap');
          .font-heading { font-family: 'Fredoka', sans-serif; }
          .font-body { font-family: 'Inter', sans-serif; }
        `}
      </style>

      {/* Background Image Handling:
        Using the texture URL provided by you. Added an overlay to ensure text readability.
      */}
      <section 
        className="relative py-16 md:py-24 overflow-hidden"
        style={{
          backgroundImage: `url('https://t4.ftcdn.net/jpg/02/91/43/77/360_F_291437773_JFOPCw7lr4J8SjUYB0m7sOR8UvKLp17y.jpg')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* White Overlay for contrast - opacity 95% to barely show texture but keep it clean */}
        <div className="absolute inset-0 bg-white/95 backdrop-blur-[2px]"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            
            {/* LEFT: Founder Image */}
            <div className="relative order-last md:order-first flex justify-center md:justify-end md:pr-10">
              <div className="relative w-full max-w-[280px] md:max-w-sm">
                {/* Decorative background shape */}
                <div className="absolute top-4 -left-4 w-full h-full bg-gray-200 rounded-3xl -z-10"></div>
                
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                  <img 
                    src="https://mypb.co.in/cdn/shop/files/Founder_of_MYPB.png?v=1765450792" 
                    alt="Founder of MYPB" 
                    className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                  />
                </div>
                
                {/* Floating Badge */}
                <div className="absolute bottom-6 -right-4 bg-white px-4 py-2 rounded-xl shadow-lg border border-gray-100 hidden sm:block transform rotate-2 hover:rotate-0 transition-transform">
                  <p className="font-heading font-bold text-gray-900 text-xs">Visionary</p>
                  <p className="font-body text-[10px] text-gray-500">Since 2023</p>
                </div>
              </div>
            </div>

            {/* RIGHT: Text Content */}
            <div className="md:pl-4 text-center md:text-left">
              
              {/* Quote Icon */}
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gray-900 rounded-full text-white mb-6 shadow-lg">
                <Quote size={20} fill="currentColor" />
              </div>

              {/* Main Heading/Message */}
              <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-900 mb-6 leading-tight">
                A Note from the Founder
              </h2>

              <div className="space-y-6 font-body text-gray-700 text-lg leading-relaxed">
                <p>
                  "We truly believe that our <span className="font-bold text-gray-900">Peanut Butter Powder</span> will satisfy your regular peanut butter cravings in an even better way."
                </p>
                
                <p>
                  "After extensive R&D, we've developed a formula that not only delivers a <span className="text-gray-900 font-semibold underline decoration-yellow-400 decoration-2 underline-offset-2">superior taste</span> compared to traditional peanut butter, but also offers significantly better macros — <span className="font-bold text-green-700">low fat, high protein, and fewer calories.</span>"
                </p>
              </div>

              {/* Signature Section */}
              <div className="mt-10 flex flex-col items-center md:items-start gap-4">
                <img 
                  src="https://mypb.co.in/cdn/shop/files/Pujan.png?v=1764664608" 
                  alt="Pujan Signature" 
                  className="h-14 w-auto opacity-90"
                />
                <div className="text-center md:text-left">
                  <p className="font-heading font-bold text-xl text-gray-900">Pujan</p>
                  <p className="font-body text-sm text-gray-500 tracking-wider uppercase font-medium">Founder, MYPB</p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>
    </>
  )
}

export default Founder
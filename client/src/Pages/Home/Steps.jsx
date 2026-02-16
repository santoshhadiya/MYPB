import React from 'react';
import { Check, Sparkles, Zap, Play } from 'lucide-react';


import step1 from "../../assets/step-1.mp4";
import step2 from "../../assets/step-2.mp4";
import step3 from "../../assets/step-3.mp4";


const steps_videos_data = [
  { video: step1, title: "Pour & Mix", desc: "Take 2 TbspMYPB." },
  { video: step2, title: "Whisk It", desc: "Mix 1.5 Tbsp Water." },
  { video: step3, title: "Enjoy!", desc: "Stir for 7 sec!" }

];


const Steps = () => {
  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');
          .font-heading { font-family: 'Fredoka', sans-serif; }
          .font-body { font-family: 'Inter', sans-serif; }
        `}
      </style>

      <section className="py-24 bg-gradient-to-b from-red-600 to-red-700 relative overflow-hidden">
        
        {/* Background Decorative Elements (Circles) */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-black/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          
          {/* Header */}
          <div className="text-center mb-16">
            
            <h1 className="text-4xl md:text-6xl font-heading font-bold text-white mb-4 leading-tight">
              Just 3 Easy Steps, <br className="hidden md:block" /> 
              Only <span className="text-yellow-300 underline decoration-wavy decoration-white/30 underline-offset-8">7 Seconds!</span>
            </h1>
            <p className="font-body text-red-100 text-lg max-w-2xl mx-auto mt-4">
              Making fresh peanut butter has never been this fun (or fast). No mess, just pure yumminess.
            </p>
          </div>

          {/* Steps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-1 md:gap-1">
            {steps_videos_data.map((item, index) => (
              <div key={index} className="flex flex-col items-center group">
                
               
                {/* Video Card */}
                <div className="relative w-[250px] aspect-[10/16] bg-black rounded-[1rem]  overflow-hidden transform transition-all duration-500 hover:-translate-y-3 hover:shadow-red-900/50">
                   {/* Video */}
                   <video 
                     src={item.video} 
                     className="w-full h-full object-cover opacity-95 group-hover:opacity-100 transition-opacity"
                     autoPlay 
                     muted 
                     loop 
                     playsInline
                   />
                   
                </div>

                {/* Text Content */}
                <div className="text-center mt-8">
                  <p className="font-body text-red-100 text-sm leading-relaxed max-w-[200px]">
                    {item.desc}
                  </p>
                </div>

              </div>
            ))}
          </div>

          

        </div>
      </section>
    </>
  );
};

export default Steps;
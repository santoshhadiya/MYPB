import React from 'react';
import { Play, Star, Award, Users, Globe, BookOpen } from 'lucide-react';

import Benner from '../Componats/Benner';
import storyImg from "../../assets/banner_our_story.png";
import brother from "../../assets/brothers.png";
/* import Owner_video from "../../assets/Owner_video.mp4"; */
/* import Owner_video_thumbnail from "../../assets/Owner_video_Thumbnail.webp"; */



const OurStory = () => {
  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap');
          .font-heading { font-family: 'Fredoka', sans-serif; }
          .font-body { font-family: 'Inter', sans-serif; }
        `}
      </style>

      <Benner img_link={storyImg} />

      <section className="bg-white py-16 md:py-24 flex flex-col items-center justify-center">
        <div className="img flex items-center justify-center">
          <img src={brother} className="w-[40%] rounded-2xl shadow-2xl m-2"/>
        </div>
        <div className="max-w-4xl mx-auto px-6">

          {/* Introduction */}
          <div className="text-center mb-16">
            <h1 className="text-3xl md:text-5xl font-heading font-bold text-gray-900 mb-6 leading-tight">
              The Birth of MYPB <br />
              <span className="text-red-600 decoration-red-200 underline decoration-wavy underline-offset-8">Where Passion Met Peanut</span>
            </h1>
            <p className="font-body text-lg text-gray-600 leading-relaxed max-w-3xl mx-auto">
              Hello, I am <span className="font-semibold text-gray-900">Pujan Jayantibhai Kachhadiya</span>, and I come from Amreli, Gujarat—a land widely known as the Peanut Hub of India. MYPB is more than just a product; it is the culmination of a deep-seated passion that overcame significant challenges to bring you a truly superior product.
            </p>
          </div>

          {/* Chapters Timeline */}
          <div className="relative max-w-4xl mx-auto pl-8 space-y-12">

            {/* Vertical Line */}
            <div className="absolute left-3 top-0 h-full w-px bg-gray-200" />

            {/* Chapter 1 */}
            <div className="relative flex gap-6">


              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <span className="text-xs font-medium text-gray-500">Chapter 1 • 2018–2021</span>
                <h3 className="mt-2 text-lg font-semibold text-gray-900">
                  From Government Exams to Entrepreneurial Dreams
                </h3>
                <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                  After graduating with a B.Sc. in 2018, I spent three years preparing for
                  government exams due to financial constraints. When stability improved,
                  my brother <strong className="text-gray-800">Maulik Jayantibhai Kachhadiya</strong>
                  guided me with real-world business insights, marking the beginning of our journey.
                </p>
              </div>
            </div>

            {/* Chapter 2 */}
            <div className="relative flex gap-6">


              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <span className="text-xs font-medium text-gray-500">Chapter 2</span>
                <h3 className="mt-2 text-lg font-semibold text-gray-900">
                  A Shocking Discovery on US Amazon
                </h3>
                <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                  While researching peanuts globally, I discovered that the top-selling
                  product in the US was <strong>Peanut Butter Powder</strong>.
                  Its nutritional advantage immediately stood out and sparked a powerful idea.
                </p>
              </div>
            </div>

            {/* Chapter 3 */}
            <div className="relative flex gap-6">


              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <span className="text-xs font-medium text-gray-500">Chapter 3</span>
                <h3 className="mt-2 text-lg font-semibold text-gray-900">
                  The Taste Test That Changed Everything
                </h3>
                <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                  Indian brands failed the taste test. The US version didn’t.
                  That moment made it clear—India deserved a healthier and tastier alternative.
                </p>
              </div>
            </div>

            {/* Chapter 4 */}
            <div className="relative flex gap-6">


              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <span className="text-xs font-medium text-gray-500">
                  Chapter 4 • 30,000 km • 200+ Trials
                </span>
                <h3 className="mt-2 text-lg font-semibold text-gray-900">
                  Zero Background, Relentless Passion
                </h3>
                <p className="mt-3 text-sm text-gray-600 leading-relaxed">
                  With no food-tech background and no machinery, I relied solely on persistence.
                  After 200+ trials and 30,000 km of travel, MYPB was born—
                  India’s first truly delicious peanut butter powder.
                </p>
              </div>
            </div>

          </div>

          {/* MYPB Today Section (Highlighted) */}
          <div className="mt-24 bg-red-600 rounded-[3rem] p-8 md:p-12 text-center text-white relative overflow-hidden shadow-2xl shadow-red-900/30">
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm border border-white/30 text-white px-4 py-1.5 rounded-full mb-6">
                <Star size={16} fill="currentColor" className="text-yellow-300" />
                <span className="font-heading font-semibold text-sm tracking-wide uppercase">Amazon Bestseller</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-heading font-bold mb-6">MYPB Today</h2>
              <p className="font-body text-red-100 text-lg max-w-2xl mx-auto mb-10">
                We became an Amazon Bestseller within just 6 months because we deliver on the promise of taste without the guilt.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                  <h4 className="text-3xl font-heading font-bold text-yellow-300 mb-1">85%</h4>
                  <p className="font-body text-sm text-white/90">Less Fat</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                  <h4 className="text-3xl font-heading font-bold text-yellow-300 mb-1">3X</h4>
                  <p className="font-body text-sm text-white/90">Fewer Calories</p>
                </div>
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
                  <h4 className="text-3xl font-heading font-bold text-yellow-300 mb-1">50%</h4>
                  <p className="font-body text-sm text-white/90">More Protein</p>
                </div>
              </div>

              <p className="font-heading font-bold text-xl md:text-2xl">"Shake it. Bake it. Spread it."</p>
            </div>

            {/* Decorative Background Circles */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-black/10 rounded-full blur-3xl translate-x-1/3 translate-y-1/3 pointer-events-none"></div>
          </div>

          {/* Owner Video Section */}
          <div className="mt-24 flex items-center justify-center flex-col">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-heading font-bold text-gray-900">A Message from the Founder</h2>
            </div>
            <div className="relative w-[400px] h-[600px] aspect-video rounded-3xl overflow-hidden shadow-2xl bg-black group cursor-pointer">
              {/* NOTE: Add onClick handler to play video logic if needed, or use default controls */}
              <video
                src="https://cdn.shopify.com/videos/c/o/v/81422ae842aa4f0f8076240d9eb27cb6.mp4#t=0.1"
                
                className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-300"
                controls
                preload="none"
              />

            </div>
          </div>

        </div>
      </section>
    </>
  )
}

export default OurStory;
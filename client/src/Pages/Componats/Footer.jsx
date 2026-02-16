import React from 'react';
import { Facebook, Instagram, Youtube, Twitter, Heart } from 'lucide-react';
import logo from "../../assets/Mypb-logo-2.avif";
import {Link} from "react-router-dom"
const Footer = () => {
  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');
          .font-heading { font-family: 'Fredoka', sans-serif; }
          .font-body { font-family: 'Inter', sans-serif; }
          
          /* Subtle Peanut/Jar Pattern Overlay */
          .bg-pattern {
            background-color: #dc2626;
            background-image: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
          }
        `}
      </style>

      <footer className=" bg-pattern text-white pt-20 pb-10 relative overflow-hidden">
        
        {/* Top Logo Section */}
        <div className=" mt-8 absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-8 py-4 rounded-b-3xl ">
            <img src={logo} className="w-[120px]"/>
        </div>

        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mt-8">
          
          {/* Column 1: Shop All */}
          <div>
            <h3 className="font-heading font-bold text-2xl mb-6 relative inline-block">
              SHOP ALL
              <span className="absolute -bottom-1 left-0 w-1/2 h-1 bg-white/30 rounded-full"></span>
            </h3>
            <ul className="space-y-3 font-body text-red-50">
              <li><a href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">Trio Pack</a></li>
              <li><a href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">Jaggery Dark Chocolate</a></li>
              <li><a href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">Pure PB</a></li>
              <li><a href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">Original PB</a></li>
              <li><a href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">Chocolate PB</a></li>
            </ul>
          </div>

          {/* Column 2: Know More */}
          <div>
            <h3 className="font-heading font-bold text-2xl mb-6 relative inline-block">
              KNOW MORE
              <span className="absolute -bottom-1 left-0 w-1/2 h-1 bg-white/30 rounded-full"></span>
            </h3>
            <ul className="space-y-3 font-body text-red-50">
              <li><Link to="/lab-reports" className="hover:text-white hover:translate-x-1 transition-all inline-block">Lab Reports</Link></li>
              <li><a href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">Wholesale</a></li>
              <li><a href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">Contact Us</a></li>
            </ul>
          </div>

          {/* Column 3: Support & Policy */}
          <div>
            <h3 className="font-heading font-bold text-2xl mb-6 relative inline-block">
              SUPPORT & POLICY
              <span className="absolute -bottom-1 left-0 w-1/2 h-1 bg-white/30 rounded-full"></span>
            </h3>
            <ul className="space-y-3 font-body text-red-50">
              <li><a href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">Terms of Service</a></li>
              <li><a href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">Refund & Returns</a></li>
              <li><a href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">Shipping Policy</a></li>
              <li><a href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">Employment Policy</a></li>
              <li><a href="#" className="hover:text-white hover:translate-x-1 transition-all inline-block">Track Order</a></li>
            </ul>
          </div>

          {/* Column 4: Follow Along */}
          <div>
            <h3 className="font-heading font-bold text-2xl mb-6 relative inline-block">
              FOLLOW ALONG
              <span className="absolute -bottom-1 left-0 w-1/2 h-1 bg-white/30 rounded-full"></span>
            </h3>
            
            {/* Social Icons */}
            <div className="flex gap-4 mb-8">
              <a href="#" className="bg-white text-red-600 p-2 rounded-full hover:bg-black hover:text-white transition-all hover:-translate-y-1 shadow-md">
                <Facebook size={20} />
              </a>
              <a href="#" className="bg-white text-red-600 p-2 rounded-full hover:bg-black hover:text-white transition-all hover:-translate-y-1 shadow-md">
                <Instagram size={20} />
              </a>
              <a href="#" className="bg-white text-red-600 p-2 rounded-full hover:bg-black hover:text-white transition-all hover:-translate-y-1 shadow-md">
                <Youtube size={20} />
              </a>
              <a href="#" className="bg-white text-red-600 p-2 rounded-full hover:bg-black hover:text-white transition-all hover:-translate-y-1 shadow-md">
                <Twitter size={20} />
              </a>
            </div>

            <div className="space-y-3">
               <a href="#" className="block font-heading font-bold text-xl hover:text-black transition-colors">OUR STORY</a>
               <a href="#" className="block font-heading font-bold text-xl hover:text-black transition-colors">RECIPES</a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="max-w-7xl mx-auto px-6 mt-16 pt-8 border-t border-white/10 text-center font-body text-sm text-red-100/60 flex flex-col md:flex-row items-center justify-between gap-4">
           <p>&copy; {new Date().getFullYear()} MYPB Foods. All rights reserved.</p>
           <p className="flex items-center gap-1">Made with <Heart size={12} fill="currentColor" /> in India</p>
        </div>

      </footer>
    </>
  );
};

export default Footer;
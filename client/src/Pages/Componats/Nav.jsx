import React, { useState, useContext } from 'react';
import { Search, User, ShoppingBag, ChevronDown, Menu, X } from 'lucide-react';
import mypb_logo from "../../assets/mypb-logo.svg";
import { Link } from "react-router-dom";
import { GlobalContext } from "../../context/GlobalContext";

const Nav = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cart } = useContext(GlobalContext);

  const totalItems = cart.reduce((total, item) => total + item.qty, 0);

  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap');
          .font-brand { font-family: 'Fredoka', sans-serif; }
          .font-body { font-family: 'Inter', sans-serif; }
        `}
      </style>

      <nav className="bg-white border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

          <div className="hidden md:flex flex-1 items-center gap-8">
            <ul className="flex gap-8 font-body font-bold text-sm uppercase tracking-wide text-gray-700">
              <li>
                <Link to="our-story" className="hover:text-red-600 transition-colors">Our Story</Link>
              </li>
              <li className="relative group cursor-pointer">
                <span className="flex items-center gap-1 hover:text-red-600 transition-colors">
                  Shop <ChevronDown size={14} />
                </span>
                <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-xl ring-1 ring-black/5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                  <div className="p-2 flex flex-col gap-1">
                    <Link to="products" className="block px-4 py-2 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg font-medium">
                      All Products
                    </Link>
                    
                  </div>
                </div>
              </li>
              <li>
                <Link to="recipes" className="hover:text-red-600 transition-colors">Recipes</Link>
              </li>
              <li>
                <a href="#" className="hover:text-red-600 transition-colors">Contact</a>
              </li>
            </ul>
          </div>

          <div className="flex-shrink-0 flex justify-center">
            <Link to="/">
              <img src={mypb_logo} alt="MYPB Logo" className="w-[120px] md:w-[150px]" />
            </Link>
          </div>

          <div className="flex flex-1 justify-end items-center gap-4 md:gap-6">
            <button className="text-gray-600 hover:text-red-600 transition-colors">
              <Link to="/recipes">
                <Search size={22} strokeWidth={2.5} />

              </Link>
            </button>
            <button className="hidden md:block text-gray-600 hover:text-red-600 transition-colors">
              <User size={22} strokeWidth={2.5} />
            </button>
            <Link to="/cart" className="relative text-gray-600 hover:text-red-600 transition-colors">
              <ShoppingBag size={22} strokeWidth={2.5} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full">
                  {totalItems}
                </span>
              )}
            </Link>

            <button
              className="md:hidden text-gray-800"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 py-4 px-6 animate-in slide-in-from-top-2">
            <ul className="flex flex-col gap-4 font-body font-semibold text-lg text-gray-800">
              <li><a href="#" className="block hover:text-red-600">Our Story</a></li>
              <li><a href="#" className="block hover:text-red-600">Shop</a></li>
              <li><a href="#" className="block hover:text-red-600">Recipes</a></li>
              <li><a href="#" className="block hover:text-red-600">Contact Us</a></li>
              <li className="pt-4 border-t border-gray-100">
                <a href="#" className="flex items-center gap-2 text-gray-600">
                  <User size={20} /> Account
                </a>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </>
  );
};

export default Nav;

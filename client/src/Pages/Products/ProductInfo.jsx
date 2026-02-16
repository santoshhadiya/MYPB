import React, { useContext, useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import {
  ShoppingBag,
  CreditCard,
  Check,
  Tag,
  ShieldCheck,
  Leaf,
  Activity,
  Users,
  ChevronLeft,
  ChevronRight,
  Circle,
  CircleDot,
  Star,
  Truck,
  RotateCcw
} from "lucide-react";
import { Link } from "react-router-dom";

import { GlobalContext } from "../../context/GlobalContext";
import Steps from "../Home/Steps";
import Founder from "../Componats/Founder";
import Benner from "../Componats/Benner";
import Snip_reel from "../Home/Snip_reel";
import poster1 from "../../assets/banner3.png";

const ProductInfo = () => {
  const { id } = useParams();
  const { product_data_all, addToCart } = useContext(GlobalContext);
  const product = product_data_all.find(item => item.id === Number(id));



  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [isZoomed, setIsZoomed] = useState(false);

  // Initialize state
  useEffect(() => {
    if (product) {
      if (product.variants && product.variants.length > 0) {
        setSelectedVariant(product.variants[0]);
      }
    }
  }, [product]);

  // Image Navigation Logic
  const handlePrevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? (product.images.length - 1) : prev - 1
    );
  };

  const handleNextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === (product.images.length - 1) ? 0 : prev + 1
    );
  };

  // Price Calculation Logic
  const getDisplayPrice = () => {
    if (!selectedVariant) return 0;
    let finalPrice = selectedVariant.price;
    if (selectedOffer) {
      const discountAmount = (finalPrice * selectedOffer.discountPercent) / 100;
      finalPrice = finalPrice - discountAmount;
    }
    return Math.round(finalPrice);
  };

  if (!product) {
    return (
      <div className="min-h-[50vh] flex flex-col items-center justify-center text-center p-6 bg-gray-50">
        <h2 className="text-2xl font-bold text-gray-400 mb-2">Product Not Found</h2>
      </div>
    );
  }

  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@400;500;600;700&family=Inter:wght@400;500;600;700&display=swap');
          .font-heading { font-family: 'Fredoka', sans-serif; }
          .font-body { font-family: 'Inter', sans-serif; }
          .no-scrollbar::-webkit-scrollbar { display: none; }
          .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
          
          /* Smooth Fade Animation */
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in { animation: fadeIn 0.5s ease-out forwards; }
        `}
      </style>

      {/* Main Product Section */}
      <section className="bg-[#fdfdfd] pt-8 pb-12 md:py-16 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          {/* Breadcrumbs / Back (Optional) */}
          <div className="mb-6 flex items-center text-sm text-gray-400 font-body">
            <Link to="/" className="hover:text-gray-900 cursor-pointer">Home</Link>
            <ChevronRight size={14} className="mx-2" />
            <Link to="/products" className="hover:text-gray-900 cursor-pointer">Shop</Link>
            <ChevronRight size={14} className="mx-2" />
            <span className="text-gray-900 font-medium truncate">{product.title}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 xl:gap-16">

            {/* LEFT: Image Gallery (Span 7 cols) */}
            <div className="lg:col-span-7 select-none space-y-6">

              {/* Main Image Stage */}
              <div
                className="relative aspect-[4/3] md:aspect-square lg:aspect-[4/3] bg-white rounded-[2rem] overflow-hidden shadow-sm border border-gray-100 group cursor-zoom-in"
                onClick={() => setIsZoomed(!isZoomed)}
              >
                {/* Floating Tags */}
                <div className="absolute top-4 left-4 z-10 flex gap-2">
                  <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                    BESTSELLER
                  </span>
                  {selectedOffer && (
                    <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm animate-pulse">
                      -{selectedOffer.discountPercent}% APPLIED
                    </span>
                  )}
                </div>

                {/* Navigation Arrows (Glassmorphism) */}
                <div className="absolute inset-0 flex items-center justify-between px-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <button
                    onClick={(e) => { e.stopPropagation(); handlePrevImage(); }}
                    className="pointer-events-auto w-12 h-12 bg-white/70 backdrop-blur-md hover:bg-white rounded-full shadow-lg flex items-center justify-center text-gray-800 transition-all active:scale-90 transform hover:-translate-x-1"
                  >
                    <ChevronLeft size={24} />
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleNextImage(); }}
                    className="pointer-events-auto w-12 h-12 bg-white/70 backdrop-blur-md hover:bg-white rounded-full shadow-lg flex items-center justify-center text-gray-800 transition-all active:scale-90 transform hover:translate-x-1"
                  >
                    <ChevronRight size={24} />
                  </button>
                </div>

                <img
                  src={product.images[currentImageIndex]}
                  alt={product.title}
                  className={`w-full h-full object-contain p-8 md:p-12 transition-transform duration-700 ease-in-out ${isZoomed ? 'scale-150 cursor-zoom-out' : 'scale-100'}`}
                />
              </div>

              {/* Thumbnails Grid */}
              {product.images && product.images.length > 1 && (
                <div className="flex gap-4 overflow-x-auto pb-2 no-scrollbar px-1 justify-center lg:justify-start">
                  {product.images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`flex-shrink-0 w-20 h-20 md:w-24 md:h-24 rounded-2xl border-2 overflow-hidden transition-all duration-300 relative
                        ${currentImageIndex === index
                          ? 'border-gray-900 opacity-100 ring-2 ring-gray-200 ring-offset-2 scale-105'
                          : 'border-transparent bg-white opacity-60 hover:opacity-100 hover:border-gray-200'
                        }`}
                    >
                      <img src={img} alt="thumbnail" className="w-full h-full object-cover mix-blend-multiply" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* RIGHT: Product Info (Span 5 cols) */}
            <div className="lg:col-span-5 flex flex-col">

              <div className="animate-fade-in">
                {/* Rating & Title */}
                <div className="flex items-center gap-2 mb-3">
                  <div className="flex text-yellow-400">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" className={i < Math.floor(product.rating || 5) ? "" : "text-gray-200"} />
                    ))}
                  </div>
                  <span className="text-sm font-medium text-gray-500 underline decoration-gray-300 underline-offset-2 cursor-pointer hover:text-gray-800">
                    {product.reviews || 0} Reviews
                  </span>
                </div>

                <h1 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-gray-900 mb-4 leading-[1.1] tracking-tight">
                  {product.title}
                </h1>

                {/* Price Block */}
                <div className="bg-gray-50 p-5 rounded-2xl border border-gray-100 mb-8 flex items-end justify-between">
                  <div className="flex flex-col">
                    <span className="text-sm text-gray-500 font-medium mb-1">Total Price</span>
                    <div className="flex items-end gap-3">
                      <span className="text-4xl font-heading font-bold text-gray-900 tracking-tight">
                        ₹{getDisplayPrice().toLocaleString()}
                      </span>
                      {selectedOffer && selectedVariant && (
                        <span className="text-xl font-heading font-bold text-gray-400 line-through mb-1.5 decoration-2">
                          ₹{selectedVariant.price.toLocaleString()}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-green-700 bg-green-100 px-3 py-1.5 rounded-full inline-flex items-center gap-1">
                      <Tag size={12} /> IN STOCK
                    </span>
                  </div>
                </div>

                {/* Variant Selector */}
                {product.variants && product.variants.length > 0 && (
                  <div className="mb-8">
                    <div className="flex justify-between items-center mb-3">
                      <label className="text-sm font-heading font-bold text-gray-900 uppercase tracking-wide">
                        Select Size
                      </label>
                      <span className="text-xs text-gray-500 font-medium">Guide</span>
                    </div>

                    <div className="grid grid-cols-3 gap-3">
                      {product.variants.map((variant, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedVariant(variant)}
                          className={`relative flex flex-col items-center p-3 rounded-xl border-2 transition-all duration-200 group
                            ${selectedVariant?.label === variant.label
                              ? "border-black bg-gray-900 text-white shadow-lg shadow-gray-200 transform scale-[1.02]"
                              : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50"
                            }`}
                        >
                          <span className="font-heading font-bold text-sm md:text-base">
                            {variant.label}
                          </span>
                          <span className={`text-xs mt-1 font-medium ${selectedVariant?.label === variant.label ? 'text-gray-300' : 'text-gray-400'}`}>
                            ₹{variant.price}
                          </span>

                          {selectedVariant?.label === variant.label && (
                            <div className="absolute -top-2 -right-2 bg-green-500 text-white p-1 rounded-full shadow-sm">
                              <Check size={10} strokeWidth={4} />
                            </div>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Offers Stack */}
                {product.offers && product.offers.length > 0 && (
                  <div className="mb-8 space-y-3">
                    <div className="flex items-center gap-2 text-gray-900 font-heading font-bold text-sm uppercase tracking-wide">
                      <Tag size={16} /> Available Offers
                    </div>

                    {product.offers.map((offer, index) => {
                      const isSelected = selectedOffer?.id === offer.id;
                      return (
                        <div
                          key={index}
                          onClick={() => setSelectedOffer(isSelected ? null : offer)}
                          className={`relative flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-all duration-200 group overflow-hidden
                            ${isSelected
                              ? "border-red-500 bg-red-50/30"
                              : "border-gray-200 bg-white hover:border-red-200 hover:shadow-sm"
                            }`}
                        >
                          {/* Left Stripe for visual pop */}
                          <div className={`absolute left-0 top-0 bottom-0 w-1 transition-colors ${isSelected ? 'bg-red-500' : 'bg-transparent group-hover:bg-red-200'}`}></div>

                          <div className={`ml-2 transition-colors duration-200 ${isSelected ? "text-red-600" : "text-gray-300"}`}>
                            {isSelected ? <CircleDot size={20} /> : <Circle size={20} />}
                          </div>

                          <div className="flex-1">
                            <div className="flex justify-between items-center">
                              <span className={`font-heading font-bold text-sm ${isSelected ? 'text-gray-900' : 'text-gray-700'}`}>
                                {offer.name}
                              </span>
                              <span className="text-[10px] font-bold bg-gray-100 text-gray-600 px-2 py-0.5 rounded uppercase tracking-wider">
                                {offer.discountPercent}% OFF
                              </span>
                            </div>
                            <p className="text-xs text-gray-500 mt-0.5 font-body line-clamp-1">
                              {offer.description}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}

                {/* CTAs */}
                <div className="flex flex-col gap-3 mb-10">
                  <div className="flex gap-4">
                    <button
                      onClick={() => addToCart(product, selectedVariant)}
                      className="flex-1 bg-black text-white font-heading font-bold text-lg py-4 rounded-xl hover:bg-gray-800 transition-all shadow-xl shadow-gray-200 flex items-center justify-center gap-2 active:scale-95 duration-200 group"
                    >
                      <ShoppingBag size={20} className="group-hover:-translate-y-1 transition-transform" />
                      Add to Cart
                    </button>

                    {/* Buy Now (Secondary) */}
                    <button className="px-6 bg-white text-gray-900 font-heading font-bold rounded-xl border-2 border-gray-200 hover:border-black transition-colors flex items-center justify-center active:scale-95 duration-200">
                      <CreditCard size={24} />
                    </button>
                  </div>

                  {/* Delivery Info */}
                  <div className="flex items-center justify-center gap-6 text-xs text-gray-500 font-medium pt-2">
                    <span className="flex items-center gap-1"><Truck size={14} /> Free Shipping</span>
                    <span className="flex items-center gap-1"><ShieldCheck size={14} /> Secure Checkout</span>
                    <span className="flex items-center gap-1"><RotateCcw size={14} /> 30-Day Returns</span>
                  </div>
                </div>

                {/* Product Highlights Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-gray-100 pt-8">
                  {/* Highlight Card 1 */}
                  <div className="bg-orange-50/50 p-4 rounded-xl border border-orange-100">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-white text-orange-500 rounded-lg shadow-sm shrink-0">
                        <Leaf size={18} />
                      </div>
                      <div>
                        <h3 className="font-heading font-bold text-gray-900 text-sm mb-1">Ingredients</h3>
                        <p className="font-body text-xs text-gray-600 leading-relaxed">
                          {product.ingredients}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Highlight Card 2 */}
                  <div className="bg-blue-50/50 p-4 rounded-xl border border-blue-100">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-white text-blue-500 rounded-lg shadow-sm shrink-0">
                        <ShieldCheck size={18} />
                      </div>
                      <div>
                        <h3 className="font-heading font-bold text-gray-900 text-sm mb-1">Free From</h3>
                        <p className="font-body text-xs text-gray-600 leading-relaxed">
                          {product.freeFrom}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Highlight Card 3 */}
                  <div className="bg-purple-50/50 p-4 rounded-xl border border-purple-100">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-white text-purple-500 rounded-lg shadow-sm shrink-0">
                        <Activity size={18} />
                      </div>
                      <div>
                        <h3 className="font-heading font-bold text-gray-900 text-sm mb-1">Tested By</h3>
                        <p className="font-body text-xs text-gray-600">{product.testedBy}</p>
                      </div>
                    </div>
                  </div>

                  {/* Highlight Card 4 */}
                  <div className="bg-pink-50/50 p-4 rounded-xl border border-pink-100">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-white text-pink-500 rounded-lg shadow-sm shrink-0">
                        <Users size={18} />
                      </div>
                      <div>
                        <h3 className="font-heading font-bold text-gray-900 text-sm mb-1">Who Can Eat</h3>
                        <p className="font-body text-xs text-gray-600">{product.suitability}</p>
                      </div>
                    </div>
                  </div>

                </div>

              </div>
            </div>
          </div>
        </div>
      </section>

   
      <Steps />
      <Founder />
      <Benner img_link={poster1} /> 
      <Snip_reel />
    </>
  );
};

export default ProductInfo;
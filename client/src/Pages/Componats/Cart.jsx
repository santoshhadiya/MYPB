import React, { useContext } from "react";
import { Link } from "react-router-dom"; // Assuming you use react-router
import { 
  Trash2, 
  Minus, 
  Plus, 
  ShoppingBag, 
  ArrowRight, 
  ShieldCheck, 
  Truck 
} from "lucide-react";


import { GlobalContext } from "../../context/GlobalContext";


const Cart = () => {
   const { cart, cartTotal, addToCart, decreaseQty, removeFromCart } = useContext(GlobalContext);

  
 
  if (cart.length === 0) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center bg-gray-50 px-4">
        <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-lg mb-6 text-gray-300">
          <ShoppingBag size={48} />
        </div>
        <h2 className="text-2xl font-heading font-bold text-gray-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 font-body mb-8 text-center max-w-sm">
          Looks like you haven't added anything to your cart yet. Go ahead and explore our products!
        </p>
        <Link 
          to="/" 
          className="bg-black text-white px-8 py-3 rounded-xl font-heading font-semibold hover:bg-gray-800 transition-colors flex items-center gap-2"
        >
          Start Shopping <ArrowRight size={18} />
        </Link>
      </div>
    );
  }

  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Inter:wght@400;500;600;700&display=swap');
          .font-heading { font-family: 'Fredoka', sans-serif; }
          .font-body { font-family: 'Inter', sans-serif; }
        `}
      </style>

      <section className="bg-gray-50 py-12 min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <h1 className="text-3xl font-heading font-bold text-gray-900 mb-8 flex items-center gap-3">
            Your Cart <span className="text-lg font-medium text-gray-500 bg-white px-3 py-1 rounded-full shadow-sm">({cart.length} items)</span>
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            
            {/* LEFT: Cart Items List */}
            <div className="lg:col-span-2 space-y-6">
              {cart.map((item, index) => (
                <div 
                  key={index} 
                  className="bg-white p-4 sm:p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-6 transition-shadow hover:shadow-md"
                >
                  {/* Product Image */}
                  <div className="w-full sm:w-28 h-28 bg-gray-50 rounded-xl flex-shrink-0 border border-gray-100 p-2">
                    <img
                      src={item.thumbnail}
                      alt={item.title}
                      className="w-full h-full object-contain mix-blend-multiply"
                    />
                  </div>

                  {/* Product Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-4">
                        <h3 className="font-heading font-bold text-gray-900 text-lg leading-tight">
                          {item.title}
                        </h3>
                        <p className="font-heading font-bold text-lg text-gray-900 sm:hidden">
                           ₹{(item.price * item.qty).toLocaleString()}
                        </p>
                      </div>
                      <p className="text-sm font-body text-gray-500 mt-1 bg-gray-100 inline-block px-2 py-0.5 rounded-md">
                        Size: {item.variant.label}
                      </p>
                    </div>

                    <div className="flex justify-between items-end mt-4">
                      {/* Quantity Controls */}
                      <div className="flex items-center gap-3">
                        <div className="flex items-center border border-gray-200 rounded-lg bg-gray-50">
                          <button
                            onClick={() => decreaseQty(item.id, item.variant.label)}
                            className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-black hover:bg-white rounded-l-lg transition-colors"
                          >
                            <Minus size={14} />
                          </button>
                          <span className="w-8 text-center font-bold text-sm text-gray-900">
                            {item.qty}
                          </span>
                          <button
                            onClick={() => addToCart({ id: item.id, title: item.title, thumbnail: item.thumbnail }, item.variant)}
                            className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-black hover:bg-white rounded-r-lg transition-colors"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                        
                        <button
                          onClick={() => removeFromCart(item.id, item.variant.label)}
                          className="text-gray-400 hover:text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors"
                          title="Remove item"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>

                      {/* Price (Desktop) */}
                      <div className="hidden sm:block text-right">
                        <p className="text-xs text-gray-400 mb-1">Total</p>
                        <p className="font-heading font-bold text-xl text-gray-900">
                          ₹{(item.price * item.qty).toLocaleString()}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* RIGHT: Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 sticky top-24">
                <h2 className="text-xl font-heading font-bold text-gray-900 mb-6">Order Summary</h2>
                
                <div className="space-y-4 font-body text-sm text-gray-600 border-b border-gray-100 pb-6">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold text-gray-900">₹{cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping Estimate</span>
                    <span className="text-green-600 font-semibold">Free</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Tax Estimate</span>
                    <span className="font-semibold text-gray-900">Included</span>
                  </div>
                </div>

                <div className="flex justify-between items-end mt-6 mb-8">
                  <span className="font-heading font-bold text-lg text-gray-900">Order Total</span>
                  <span className="font-heading font-bold text-3xl text-gray-900">₹{cartTotal.toLocaleString()}</span>
                </div>

                <button className="w-full bg-black text-white py-4 rounded-xl font-heading font-bold text-lg hover:bg-gray-800 transition-all shadow-lg shadow-gray-200 active:scale-[0.98] flex justify-center items-center gap-2 group">
                  Proceed to Checkout
                  <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                </button>

                {/* Trust Badges */}
                <div className="mt-6 grid grid-cols-2 gap-4">
                  <div className="flex flex-col items-center text-center gap-2 p-3 bg-gray-50 rounded-lg">
                    <ShieldCheck size={20} className="text-gray-400" />
                    <span className="text-xs font-medium text-gray-500">Secure Payment</span>
                  </div>
                  <div className="flex flex-col items-center text-center gap-2 p-3 bg-gray-50 rounded-lg">
                    <Truck size={20} className="text-gray-400" />
                    <span className="text-xs font-medium text-gray-500">Fast Delivery</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
};

export default Cart;
import React from "react";
import { ShoppingBag, Star } from "lucide-react";
import { Link } from "react-router-dom";

const Best_Selling = ({ product_data, title1, title2 }) => {
  return (
    <section className="py-20 bg-white">
      {/* Import fonts: Fredoka for headings (Playful), Inter for data (Professional) */}
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600&family=Inter:wght@400;500;600;700&display=swap');
          .font-heading { font-family: 'Fredoka', sans-serif; }
          .font-body { font-family: 'Inter', sans-serif; }
          .font-kid { font-family: 'Fredoka', sans-serif; }
        `}
      </style>

      <div className="max-w-7xl mx-auto px-6">

        {/* Header Section */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-heading font-semibold text-gray-900">
            {title1}{" "}
            <span className="text-red-600 decoration-red-200 underline decoration-wavy underline-offset-4">
              {title2}
            </span>
          </h1>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
          {product_data.map((val, index) => {
            const featured = index === 0;

            //  LOGIC FIX (based on new product data)
            const displayPrice =
              val.variants && val.variants.length > 0
                ? Math.min(...val.variants.map(v => v.price))
                : val.basePrice;

            return (
              <Link to={`/products_info/${val.id}`} className="pointer" key={val.id}>
                <div
                  className={`group flex flex-col transition-all duration-300 hover:-translate-y-1
                  ${featured ? "" : ""}
                `}
                >
                  {/* Image Area */}
                  <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-gray-50 mb-4 border border-gray-100 group-hover:shadow-lg transition-shadow duration-300">
                    <img
                      src={val.thumbnail}
                      alt={val.title}
                      className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Details */}
                  <div className="flex flex-col flex-grow text-center px-1">
                    <h3 className="font-kid font-bold text-gray-800 text-sm leading-relaxed line-clamp-2 mb-2 min-h-[2.5rem] group-hover:text-red-600 transition-colors">
                      {val.title}
                    </h3>

                    <div className="mt-auto pt-2">
                      {/*  PRICE FIXED */}
                      <p className="font-heading text-lg text-gray-900 mb-3">
                        Rs.{displayPrice}.00
                      </p>

                      <button
                        className={`w-full py-2.5 rounded-full font-body text-sm font-semibold transition-all duration-200 border
                        bg-white border-gray-200 text-gray-700 hover:border-red-500 hover:text-red-600
                      `}
                      >
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Best_Selling;

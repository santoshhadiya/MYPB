import React, { useState } from 'react';
import { Search, X, ChefHat, Utensils, Clock, Heart } from 'lucide-react';

import shake_img1 from "../../assets/Shake_it-1.jpeg";
import shake_img2 from "../../assets/Shake_it-2.jpeg";
import shake_img3 from "../../assets/Shake_it-3.jpeg";
import shake_img4 from "../../assets/Shake_it-4.webp";
import shake_img5 from "../../assets/Shake_it-5.jpeg";
import bake_img1 from "../../assets/Bake_it-1.webp";
import bake_img2 from "../../assets/Bake_it-2.webp";
import bake_img3 from "../../assets/Bake_it-3.jpeg";
import spread_img1 from "../../assets/Spread_it_1.webp";
import spread_img2 from "../../assets/Spread_it_2.jpeg";
import spread_img3 from "../../assets/Spread_it_3.jpeg";
import spread_img4 from "../../assets/Spread_it_4.jpeg";

const recipes_data = [
 {
    type: "shake it",
    img: shake_img1, // replace with shake_img1
    title: "MYPB Oreo Smoothie",
    ingredients: "1 fresh banana \n 2 TBSP. MYPB original\n1/3 cup milk (150ml)\n 20g granola \n 2 Oreo biscuits",
    instructions:"Mix the first 3 ingredients in a high-speed blender.\n Then garnish as desired."
  },
  {
    type: "shake it",
    img: shake_img3,
    title: "Chocolate Protein Shake",
    ingredients: "1 frozen banana\n1 cup milk (150 ml)\n3 scoops MYPB Chocolate\n1 scoop protein powder",
    instructions: "Mix all ingredients in a high-speed blender. Blend until smooth and creamy.",
  },
  {
    type: "shake it",
    img: shake_img4,
    title: "Banana Protein Shake",
    ingredients: "1 fresh banana\n1 cup milk (180ml)\n1 scoop protein powder\n2 scoop MYPB original",
    instructions: "Blend all ingredients until smooth and creamy in a high-speed blender.",
  },
  {
    type: "shake it",
    img: shake_img5,
    title: "Ultimate Chocolate Shake",
    ingredients: "1.5 scoops MYPB chocolate PB powder\n2 tbsp sugar\n2 tbsp choco chips\n1 cup milk/water (250ML)\n1 tbsp cocoa powder",
    instructions: "Blend until mixed well.",
  },
  {
    type: "bake it",
    img: bake_img1,
    title: "PB Crackers",
    ingredients: "1/2 cup Ground Rolled Oats\n1 tbsp Baking powder\n1 tbsp Cinnamon Powder\nPinch of salt\n2 tbsp Sweetener\n4 tbsp MYPB Pure PB Powder\n1/3 cup Water\n1 tsp Vanilla",
    instructions: "Mix dry ingredients. Add water to make a tight dough.\nFlatten dough to 2mm thick.\nCut shapes & poke holes.\nBake @180°C for 25-30 mins.",
  },
  {
    type: "bake it",
    img: bake_img2,
    title: "Energy Bites",
    ingredients: "1/2 cup peanuts crushed\n4 tbsp MYPB Chocolate PB powder\n1 medium banana\n2 tsp Olive oil",
    instructions: "1. Crush peanuts.\n2. Add PB powder.\n3. Mash banana and mix to form sticky dough.\n4. Form bite sized balls.\n5. Coat in cocoa or peanuts.\n6. Refrigerate.",
  },
  {
    type: "bake it",
    img: bake_img3,
    title: "Protein Crepe Cake",
    ingredients: "1 cup Oat flour\n1 Egg\nWater\n1 tsp Baking soda\n1 tbsp Sweetener",
    instructions: "Mix until no lumps. Add water for thick batter consistency. Cook as crepes.",
  },
  {
    type: "spread it",
    img: spread_img1,
    title: "Homemade Snickers",
    ingredients: "10 pitted dates\n1/4 cup hot water\n1/2 cup roasted rolled oats\n2 tbsp MYPB Original PB Powder\n1 tsp vanilla\n3 tbsp roasted peanuts\n1/2 cup melted dark chocolate",
    instructions: "Soak & Blend dates.\nMix oats, date paste, PB powder, vanilla.\nPress into container & chill.\nAdd caramel layer (date paste) & peanuts. Freeze 1 hr.\nCoat in melted chocolate.",
  },
  {
    type: "spread it",
    img: spread_img2,
    title: "Guiltfree Choco Magnums",
    ingredients: "2 Bananas\n1 tsp Vanilla\n2 tbsp MYPB Chocolate PB Powder\n1/2 cup water",
    instructions: "Blend bananas, vanilla, PB powder, water.\nFreeze in molds for 6 hrs.\nDip in melted chocolate.",
  },
  {
    type: "spread it",
    img: spread_img3,
    title: "Chocolate Ice Cream",
    ingredients: "3 tbsp MYPB Chocolate\n3 bananas\n2 tbsp cocoa powder\n¼ cup milk (50 ml)\n1½ Choco chips",
    instructions: "Blend first 4 ingredients. Garnish with chips.\nFreeze overnight.",
  },
  {
    type: "spread it",
    img: spread_img4,
    title: "PB Honey Spread",
    ingredients: "4 Tbsp MYPB pure\n1/3 cup honey\n2 tbsp water",
    instructions: "Combine all ingredients until smooth.\nSpread on toast or fruit.",
  },
];

const Recipes = () => {
  const [filter, setFilter] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  // Filter Logic
  const filteredRecipes = recipes_data.filter((recipe) => {
    const matchesCategory = filter === 'ALL' || recipe.type.toUpperCase() === filter;
    const matchesSearch = recipe.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <>
      <style>
        {`
          @import url('https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Inter:wght@400;500;600&display=swap');
          .font-heading { font-family: 'Fredoka', sans-serif; }
          .font-body { font-family: 'Inter', sans-serif; }
        `}
      </style>

     <section className="min-h-screen bg-gradient-to-b from-orange-50 to-white py-20 px-6">
  <div className="max-w-7xl mx-auto">

    {/* Header */}
    <div className="text-center mb-16">
      <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-red-600">
        Recipes
      </h1>
      <p className="mt-4 text-lg text-gray-700 max-w-2xl mx-auto">
        Bold flavors. Clean nutrition. Recipes that go everywhere PB can.
      </p>
    </div>

    {/* Controls */}
    <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-16">
      {/* Search */}
      <div className="relative w-full md:w-96">
        <Search
          size={20}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-red-400"
        />
        <input
          type="text"
          placeholder="Search recipes"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full rounded-full bg-white border border-red-200 pl-12 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-300"
        />
      </div>

      {/* Filters */}
      <div className="flex gap-3 flex-wrap justify-center">
        {["ALL", "SHAKE IT", "BAKE IT", "SPREAD IT"].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-6 py-2 rounded-full font-semibold text-sm transition-all
              ${
                filter === cat
                  ? "bg-gradient-to-r from-red-600 to-orange-500 text-white shadow-lg"
                  : "bg-white text-gray-700 border border-gray-200 hover:border-red-400 hover:text-red-600"
              }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>

    {/* Recipes Grid */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
      {filteredRecipes.map((val, index) => (
        <div
          key={index}
          onClick={() => setSelectedRecipe(val)}
          className="group relative rounded-3xl overflow-hidden cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-500"
        >
          {/* Image */}
          <img
            src={val.img}
            alt={val.title}
            className="w-full h-[420px] object-cover group-hover:scale-110 transition-transform duration-700"
          />

          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

          {/* Content */}
          <div className="absolute bottom-0 p-6 text-white">
            <span className="inline-block bg-orange-500/90 px-3 py-1 rounded-full text-xs font-bold uppercase mb-3">
              {val.type}
            </span>
            <h3 className="text-2xl font-bold leading-tight mb-2">
              {val.title}
            </h3>

            <div className="flex items-center gap-4 text-sm opacity-90">
              <span className="flex items-center gap-1">
                <ChefHat size={16} /> Easy
              </span>
              <span className="flex items-center gap-1">
                <Clock size={16} /> 5 min
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>

  {/* Modal */}
  {selectedRecipe && (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={() => setSelectedRecipe(null)}
      />

      <div className="relative bg-white rounded-3xl max-w-5xl w-full overflow-hidden shadow-2xl z-10">
        <button
          onClick={() => setSelectedRecipe(null)}
          className="absolute top-4 right-4 bg-white/90 hover:bg-red-100 p-2 rounded-full"
        >
          <X size={22} />
        </button>

        <div className="grid md:grid-cols-2">
          <img
            src={selectedRecipe.img}
            alt={selectedRecipe.title}
            className="w-full h-full object-cover"
          />

          <div className="p-10">
            <span className="inline-block bg-red-100 text-red-600 px-4 py-1 rounded-full text-xs font-bold uppercase mb-4">
              {selectedRecipe.type}
            </span>

            <h2 className="text-4xl font-extrabold text-gray-900 mb-8">
              {selectedRecipe.title}
            </h2>

            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-bold text-red-600 mb-3">
                  Ingredients
                </h3>
                <ul className="space-y-2 text-gray-700">
                  {selectedRecipe.ingredients.split("\n").map((item, i) => (
                    <li key={i}>• {item}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-bold text-red-600 mb-3">
                  Instructions
                </h3>
                <div className="space-y-2 text-gray-700 leading-relaxed">
                  {selectedRecipe.instructions.split("\n").map((step, i) => (
                    <p key={i}>{step}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )}
</section>


      {/* Detail Modal */}
      {selectedRecipe && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
            onClick={() => setSelectedRecipe(null)}
          ></div>

          <div className="bg-white rounded-[2rem] shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto relative z-10 animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setSelectedRecipe(null)}
              className="absolute top-4 right-4 bg-gray-100 hover:bg-red-100 text-gray-600 hover:text-red-600 p-2 rounded-full transition-colors z-20"
            >
              <X size={24} />
            </button>

            <div className="grid md:grid-cols-2">
              {/* Image Side */}
              <div className="h-64 md:h-full min-h-[400px]">
                <img
                  src={selectedRecipe.img}
                  alt={selectedRecipe.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content Side */}
              <div className="p-8 md:p-10">
                <span className="inline-block bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs font-bold uppercase mb-4 font-heading">
                  {selectedRecipe.type}
                </span>
                <h2 className="text-3xl md:text-4xl font-heading font-bold text-gray-900 mb-6">
                  {selectedRecipe.title}
                </h2>

                <div className="space-y-8">
                  <div>
                    <h3 className="flex items-center gap-2 font-heading font-bold text-xl text-red-600 mb-3">
                      <Utensils size={20} /> Ingredients
                    </h3>
                    <ul className="font-body text-gray-600 space-y-2">
                      {selectedRecipe.ingredients.split('\n').map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="w-1.5 h-1.5 bg-red-400 rounded-full mt-2 shrink-0"></span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="flex items-center gap-2 font-heading font-bold text-xl text-red-600 mb-3">
                      <ChefHat size={20} /> Instructions
                    </h3>
                    <div className="font-body text-gray-600 space-y-3 leading-relaxed">
                      {selectedRecipe.instructions.split('\n').map((step, i) => (
                        <p key={i}>{step}</p>
                      ))}
                    </div>
                  </div>
                </div>


              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Recipes;
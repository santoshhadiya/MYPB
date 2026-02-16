// ================================
// Product Images Imports
// ================================
import img1 from "./trio_pack.webp";
import img2 from "./Dark_chocolate_peanut_butter.webp";
import img3 from "./Dark chocolate pb powder.webp";
import img4 from "./Pure pb powder.webp";
import img5 from "./original PB powder.webp";

import trio_Pack_1 from "./Trio Pack1.webp";
import trio_Pack_2 from "./Trio Pack2.webp";
import trio_Pack_3 from "./Trio Pack3.webp";
import trio_Pack_4 from "./Trio Pack4.webp";
import trio_Pack_5 from "./Trio Pack5.webp";
import trio_Pack_6 from "./Trio Pack6.webp";
import trio_Pack_7 from "./Trio Pack7.webp";
import trio_Pack_8 from "./Trio Pack8.webp";
import trio_Pack_9 from "./Trio Pack9.webp";
import trio_Pack_10 from "./Trio Pack10.webp";

import dark_Chocolate1 from "./Dark Chocolate_1.webp";
import Dark_Chocolate_2 from "./Dark Chocolate_2.webp";
import Dark_Chocolate_3 from "./Dark Chocolate_3.webp";

import Pure_PB_Powder_1 from "./Pure PB Powder_1.webp";
import Pure_PB_Powder_2 from "./Pure PB Powder_2.webp";

import Original_PB_Powder_1 from "./Original PB Powder_1.webp";
import Original_PB_Powder_2 from "./Original PB Powder_2.webp";

// ================================
// Products Data
// ================================
const product_data = [
  {
    id: 1,
    title: "MYPB Trio Pack | 230g x 3",
    basePrice: 1347,
    thumbnail: img1,
    images: [
      img1,
      trio_Pack_1,
      trio_Pack_2,
      trio_Pack_3,
      trio_Pack_4,
      trio_Pack_5,
      trio_Pack_6,
      trio_Pack_7,
      trio_Pack_8,
      trio_Pack_9,
      trio_Pack_10,
    ],
    variants: [
      {
        label: "230g x 3",
        price: 999,
      },
    ],
    offers: [
      {
        id: 'offer1',
        name: "Trio Pack",
        discountPercent: 25.835,
      },
    ],
    ingredients:
      "Pure: Peanut Butter Powder (100%). Original: Peanut Powder (87%), Sugar (11%), Himalayan Pink Salt (1.2%). Chocolate: Peanut Powder (67%), Sugar (22.5%), Cocoa Powder (7.5%), Himalayan Pink Salt (1.2%).",
    freeFrom:
      "Preservatives, Sodium Benzoate, Mono- and Diglycerides, Hydrogenated Palm Oil, Artificial Flavours, Refined Sugar, Emulsifiers (E-471)",
    testedBy: "Eurofins & Equinox",
    suitability:
      "Suitable for kids, adults, and seniors. Not recommended for individuals with peanut allergies.",
  },

  {
    id: 2,
    title: "Dark Chocolate PB Powder | Jaggery - 230g",
    basePrice: 449,
    thumbnail: img2,
    images: [
      img2,
      dark_Chocolate1,
      trio_Pack_2,
      trio_Pack_3,
      trio_Pack_4,
      trio_Pack_5,
      trio_Pack_6,
      trio_Pack_7,
      trio_Pack_8,
      trio_Pack_9,
      trio_Pack_10,
    ],
    variants: [
      {
        label: "230g",
        price: 449,
      },
    ],
    offers: [
      { id: 'offer1', name: "Buy 1", discountPercent: 11 },
      { id: 'offer2', name: "Buy 2", discountPercent: 18 },
    ],
    ingredients:
      "Roasted Peanut Butter Powder, Jaggery, Natural Cocoa Powder, Himalayan Pink Salt",
    freeFrom:
      "Preservatives, Sodium Benzoate, Mono- and Diglycerides, Hydrogenated Palm Oil, Artificial Flavours, Refined Sugar, Emulsifiers (E-471)",
    testedBy: "Eurofins & Equinox",
    suitability:
      "Suitable for kids, adults, and seniors. Not recommended for individuals with peanut allergies.",
  },

  {
    id: 3,
    title: "Dark Chocolate PB Powder",
    basePrice: 449,
    thumbnail: img3,
    images: [
      img3,
      Dark_Chocolate_2,
      Dark_Chocolate_3,
      trio_Pack_4,
      trio_Pack_5,
      trio_Pack_6,
      trio_Pack_7,
      trio_Pack_8,
      trio_Pack_9,
      trio_Pack_10,
    ],
    variants: [
      { label: "230g", price: 449 },
      { label: "400g", price: 699 },
      { label: "900g", price: 1499 },
    ],
    offers: [
      {id: 'offer1', name: "Buy 1", discountPercent: 11 },
      {id: 'offer2', name: "Buy 2", discountPercent: 18 },
    ],
    ingredients:
      "Roasted Peanut Powder (67%), Sugar (22.5%), Natural Cocoa Powder (7.5%), Himalayan Pink Salt (1.2%)",
    freeFrom:
      "Preservatives, Sodium Benzoate, Mono- and Diglycerides, Hydrogenated Palm Oil, Artificial Flavours, Refined Sugar, Emulsifiers (E-471)",
    testedBy: "Eurofins & Equinox",
    suitability:
      "Suitable for kids, adults, and seniors. Not recommended for individuals with peanut allergies.",
  },

  {
    id: 4,
    title: "Pure PB Powder",
    basePrice: 449,
    thumbnail: img4,
    images: [
      img4,
      Pure_PB_Powder_1,
      Pure_PB_Powder_2,
      trio_Pack_4,
      trio_Pack_5,
      trio_Pack_6,
      trio_Pack_7,
      trio_Pack_8,
      trio_Pack_9,
      trio_Pack_10,
    ],
    variants: [
      { label: "230g", price: 449 },
      { label: "400g", price: 699 },
      { label: "900g", price: 1499 },
    ],
    offers: [
      {id: 'offer1', name: "Buy 1", discountPercent: 11 },
      {id: 'offer2', name: "Buy 2", discountPercent: 18 },
    ],
    ingredients: "Roasted Peanut Butter Powder (100%)",
    freeFrom:
      "Preservatives, Sodium Benzoate, Mono- and Diglycerides, Hydrogenated Palm Oil, Artificial Flavours, Refined Sugar, Emulsifiers (E-471)",
    testedBy: "Eurofins & Equinox",
    suitability:
      "Suitable for kids, adults, and seniors. Not recommended for individuals with peanut allergies.",
  },
  {
    id: 5,
    title: "Original PB Powder",
    basePrice: 449,
    thumbnail: img5,
    images: [
      img5,
      Original_PB_Powder_1,
      Original_PB_Powder_2,
      trio_Pack_4,
      trio_Pack_5,
      trio_Pack_6,
      trio_Pack_7,
      trio_Pack_8,
      trio_Pack_9,
      trio_Pack_10,
    ],
    variants: [
      { label: "230g", price: 449 },
      { label: "400g", price: 699 },
      { label: "900g", price: 1499 },
    ],
    offers: [
      {id: 'offer1', name: "Buy 1", discountPercent: 11 },
      {id: 'offer2', name: "Buy 2", discountPercent: 18 },
    ],
    ingredients: "Peanuts (87%), Sugar (11%), Salt (1.2%)",
    freeFrom:
      "Preservatives, Sodium Benzoate, Mono- and Diglycerides, Hydrogenated Palm Oil, Artificial Flavours, Refined Sugar, Emulsifiers (E-471)",
    testedBy: "Eurofins & Equinox",
    suitability:
      "Suitable for kids, adults, and seniors. Not recommended for individuals with peanut allergies.",
  },
];

export default product_data;

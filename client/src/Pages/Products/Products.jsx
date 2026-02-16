import React, { useContext, useState } from 'react'
import Best_Selling from '../Home/Best_Selling'


import { GlobalContext } from '../../context/GlobalContext';


/* const product_data = [
  {
    id:1,
    title: "MYPB Trio Pack | 230g",
    price: 1347,
    thumbnail: img1,
    images: [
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
  },
  {
    id:2,
    title: "Dark Chocolate PB Powder | Jaggery - 230g",
    price: 449,
    thumbnail: img2,
    images: [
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
  },
  {
    id:3,
    title: "Dark Chocolate PB Powder",
    price: 449,
    thumbnail: img3,
    images: [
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
  },
  {
    id:4,
    title: "Pure PB Powder",
    price: 449,
    thumbnail: img4,
    images: [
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
  },
  {
    id:5,
    title: "Original PB Powder",
    price: 449,
    thumbnail: img5,
    images: [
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
  },
]; */


const Products = () => {
  
const {product_data_all}=useContext(GlobalContext)

  return (
    <>
    <Best_Selling product_data={product_data_all} title1="All" title2="Products"/>
    </>
  )
}

export default Products
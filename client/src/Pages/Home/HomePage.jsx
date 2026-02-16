import React, { useContext } from 'react'
import Nav from '../Componats/Nav'
import Benner from '../Componats/Benner'
import Best_Selling from './Best_Selling'
import Snip_reel from './Snip_reel'
import Steps from './Steps'
import Firt_Choice from './Firt_Choice'
import Footer from '../Componats/Footer'

/* images */
import banner_media from "../../assets/banner2.png"
import banner from "../../assets/banner.png";
import Comparison_img from "../../assets/Comparison.png"
import { GlobalContext } from '../../context/GlobalContext'



const HomePage = () => {
  const {product_data_all}=useContext(GlobalContext);
  return (
    <>
  
    <Benner img_link={banner}/>
    <Best_Selling product_data={product_data_all} title1="Best Selling" title2="Products"/>
    <Benner img_link={Comparison_img}/>
    <Snip_reel/>
    <Steps/>
    <Firt_Choice/>
    <Benner img_link={banner_media}/>
    </>
  )
}

export default HomePage
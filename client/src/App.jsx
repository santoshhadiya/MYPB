import React from 'react'


import Nav from './Pages/Componats/Nav';
import Footer from './Pages/Componats/Footer';
import HomePage from './Pages/Home/HomePage';
import OurStory from './Pages/our-story/OurStory';
import Recipes from './Pages/Recipes/Recipes';
import Products from './Pages/Products/Products';
import { BrowserRouter, Routes, Route } from "react-router-dom"
import ProductInfo from './Pages/Products/ProductInfo';
import Cart from './Pages/Componats/Cart';
import LabReports from './Pages/Componats/LabReports';
const App = () => {
  return (
    <>
      <BrowserRouter>

        <Nav />
        <Routes>
          <Route path='/' element={<HomePage />} />
          <Route path='/our-story' element={<OurStory />} />
          <Route path='/recipes' element={<Recipes />} />
          <Route path='/products' element={<Products />} />
          <Route path='/products_info/:id' element={<ProductInfo/>} />
          <Route path="/cart" element={<Cart/>}/>
          <Route path="/lab-reports" element={<LabReports/>}/>
        </Routes>
        <Footer />

      </BrowserRouter>
    </>
  )
}

export default App
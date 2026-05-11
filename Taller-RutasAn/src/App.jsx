import React from 'react'
import { Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';

import Home from './pages/Home';
import Products from './pages/Products';
import Contact from './pages/Contact';
import Hombre from './pages/Products/Hombre';
import Mujer from './pages/Products/Mujer';

const App = () => {
  return (
    <>
      <Header />

      <Navbar />

      <Routes>

        <Route path='/' element={<Home />} />
        <Route path='/productos' element={<Products />} />
        <Route path='/contacto' element={<Contact />} />

        <Route path='/products/hombre' element={<Hombre />} />
        <Route path='/products/mujer' element={<Mujer />} />

      </Routes>

      <Footer />
    </>
  )
}

export default App
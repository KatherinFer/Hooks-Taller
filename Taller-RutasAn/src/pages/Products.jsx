//import React from 'react'
import { Link } from 'react-router-dom';
import './Products.css';

const Products = () => {
  return (
    <div className='products'>
        <h1>Estos son nuestros productos</h1>
        <Link to='/products/hombre'>Hombre</Link>
        <Link to='/products/mujer'>Mujer</Link>
    </div>
  )
}

export default Products

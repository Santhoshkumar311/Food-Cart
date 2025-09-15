import React from 'react'
import './Product.css'
import { useContext } from 'react';
import { CartContext } from '../App';
export const Product = ({product}) => {
    const {cart, setCart} = useContext(CartContext);

    const name = product.name.length > 21 ? product.name.substring(0, 21) + "..." : product.name;
   const addCart = () =>{
    setCart([...cart, product])
   }
   const removeCart = () =>{
    setCart(cart.filter((item) => item.id !== product.id))
   }

  return (
    <div className="product">
        <div className="img">
            <img src={product.image} alt={product.name} />
        </div>
        <div className='details'>
            <h3>{name}</h3>
            <p>Price Rs: {product.amt}</p>
            {cart.includes(product) ? <button className='remove' onClick={removeCart}>Remove from Cart</button> : <button  onClick={addCart}>Add to Cart</button>}
        </div>
     
    </div>

  )
}

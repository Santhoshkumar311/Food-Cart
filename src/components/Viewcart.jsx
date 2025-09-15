import React, { useEffect , useContext  } from 'react'
import './Viewcart.css'
import { useState } from 'react'
import { CartContext } from '../App';

export const Viewcart = () => {
  const { cart, setCart } = useContext(CartContext);

    const [total, setTotal] = useState(0);
    useEffect(() => {
      setTotal(cart.reduce((acc, curr) => acc + curr.amt, 0));
    }, [cart]);

  return (
   <>
   <h1 className='cart-heading'>Your Cart</h1>
    <div className='cart-container'>
                 {cart.map((item) => (
               <div className="cart-product" key={item.id}>
                    <div className="img">
                        <img src={item.image} alt={item.name} />
                   </div>
                   <div className="cart-product-details">
                       <h3>{item.name}</h3>
                       <p>Price: Rs. {item.amt}</p>
                       <button onClick={() => setCart(cart.filter((i) => i.id !== item.id))}>Remove</button>
                   </div>
                </div>
            ))}
        </div>
  <h1 className='cart-amt'>Total Amount Rs: {total}</h1>
   </>
  )
}

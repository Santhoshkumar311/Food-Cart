import { BrowserRouter, Route, Routes } from 'react-router-dom';
import './App.css';
import {Header} from './components/Header';
import {Home} from './components/Home';
import {Viewcart} from './components/Viewcart';
import { useState , createContext} from 'react';

export const CartContext = createContext();

function App() {
  const [cart, setCart] = useState([]);

  return (
   <CartContext.Provider value={{cart, setCart}}>
      <BrowserRouter>
      <Header cart={cart} />
      <div className="container">
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/cart' element={<Viewcart  />} />
        </Routes>
</div>
      </BrowserRouter>
   </CartContext.Provider>
  );
}

export default App;
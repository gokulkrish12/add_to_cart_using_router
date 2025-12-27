import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Products from "./pages/Products";
import Cart from "./pages/Cart";

const App = () => {
  const [cart, setCart] = useState([]);

  return (
    <>
      <Navbar cartCount={cart.reduce((a, c) => a + c.quantity, 0)} />
      <Routes>
        <Route path="/" element={<Products cart={cart} setCart={setCart} />} />
        <Route path="/cart" element={<Cart cart={cart} setCart={setCart} />} />
      </Routes>
    </>
  );
};

export default App;

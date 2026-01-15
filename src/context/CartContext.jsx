import React, { createContext, useState } from "react";

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // ✅ cart empty se start hoga
  const [cart, setCart] = useState([]);

  // Add item (jo user add karega wahi aayega)
  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  // Remove item
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // ✅ Total price (live update)
  const totalPrice = cart.reduce((total, item) => {
    return total + Number(item.price || 0);
  }, 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, totalPrice }}>
      {children}
    </CartContext.Provider>
  );
};




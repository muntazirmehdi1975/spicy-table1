import React, { createContext, useContext, useMemo, useState } from 'react';

const CartContext = createContext(null);

function readSavedCart() {
  try {
    const saved = localStorage.getItem('spice-cart');
    const parsed = saved ? JSON.parse(saved) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (_error) {
    localStorage.removeItem('spice-cart');
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(readSavedCart);

  function persist(next) {
    setItems(next);
    localStorage.setItem('spice-cart', JSON.stringify(next));
  }

  function addToCart(food) {
    const next = [...items];
    const existing = next.find((item) => item._id === food._id);
    if (existing) existing.quantity += 1;
    else next.push({ ...food, quantity: 1 });
    persist(next);
  }

  function updateQuantity(id, quantity) {
    persist(items.map((item) => (item._id === id ? { ...item, quantity: Math.max(1, quantity) } : item)));
  }

  function removeFromCart(id) {
    persist(items.filter((item) => item._id !== id));
  }

  function clearCart() {
    persist([]);
  }

  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = subtotal >= 2500 || subtotal === 0 ? 0 : 120;
  const total = subtotal + deliveryFee;

  const value = useMemo(
    () => ({ items, addToCart, updateQuantity, removeFromCart, clearCart, subtotal, deliveryFee, total }),
    [items, subtotal, deliveryFee, total]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  return useContext(CartContext);
}

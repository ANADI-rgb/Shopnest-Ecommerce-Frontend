import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { readStorage, writeStorage } from "../utils/helpers";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => readStorage("shopnest_cart", []));
  const [wishlist, setWishlist] = useState(() => readStorage("shopnest_wishlist", []));

  useEffect(() => writeStorage("shopnest_cart", cart), [cart]);
  useEffect(() => writeStorage("shopnest_wishlist", wishlist), [wishlist]);

  const addToCart = (product, quantity = 1) => {
    setCart(prev => {
      const found = prev.find(item => item.id === product.id);
      return found
        ? prev.map(item => item.id === product.id ? {...item, quantity: Math.min(item.quantity + quantity, product.stock)} : item)
        : [...prev, {...product, quantity}];
    });
  };

  const updateQuantity = (id, quantity) => {
    setCart(prev => prev.map(item => item.id === id ? {...item, quantity: Math.max(1, Math.min(quantity, item.stock))} : item));
  };

  const removeFromCart = id => setCart(prev => prev.filter(item => item.id !== id));

  const toggleWishlist = product => {
    setWishlist(prev => prev.some(item => item.id === product.id)
      ? prev.filter(item => item.id !== product.id)
      : [...prev, product]);
  };

  const moveToWishlist = product => {
    toggleWishlist(product);
    removeFromCart(product.id);
  };

  const clearCart = () => setCart([]);

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const wishlistCount = wishlist.length;
  const subtotal = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.quantity, 0), [cart]);

  return (
    <CartContext.Provider value={{
      cart, wishlist, addToCart, updateQuantity, removeFromCart, toggleWishlist,
      moveToWishlist, clearCart, cartCount, wishlistCount, subtotal
    }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
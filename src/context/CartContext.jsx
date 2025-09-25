"use client";
import { createContext, useContext, useEffect, useState } from "react";
import api from "../lib/axios";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(true);

  // Fetch cart from server
  const fetchCart = async () => {
    setLoading(true);
    try {
      const res = await api.get("/cart", { withCredentials: true });
      setCart(res.data);
    } catch (err) {
      if (err.response && err.response.status === 401) {
        setCart({ items: [] });
      } else {
        console.error("Cart fetch failed:", err);
      }
    } finally {
      setLoading(false);
    }
  };

  // Load cart on mount
  useEffect(() => {
    fetchCart();
  }, []);

  // Add item
  const addToCart = async (productId, quantity = 1) => {
    try {
      await api.post(
        "/cart",
        { productId, quantity },
        { withCredentials: true }
      );
      await fetchCart(); // ✅ always reload fresh populated cart
    } catch (err) {
      console.error("Add to cart failed:", err);
    }
  };

  // Update quantity
  const updateQuantity = async (productId, quantity) => {
    try {
      await api.put(
        "/cart",
        { productId, quantity },
        { withCredentials: true }
      );
      await fetchCart(); // ✅ ensures populated data
    } catch (err) {
      console.error("Update failed:", err);
    }
  };

  // Remove item
  const removeItem = async (productId) => {
    try {
      await api.delete(`/cart/${productId}`, { withCredentials: true });
      await fetchCart(); // ✅ avoids stale/manual filtering
    } catch (err) {
      console.error("Remove failed:", err);
    }
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        loading,
        addToCart,
        updateQuantity,
        removeItem,
        fetchCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);

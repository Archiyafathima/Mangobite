import React, { createContext, useContext, useState, useEffect } from "react";
import toast from "react-hot-toast";

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within CartProvider");
  }
  return context;
};

export const CartProvider = ({ children }) => {
  // Load cart from localStorage or initialize empty
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("homemart_cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  //sconsole.log("cartItems : ", cartItems);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem("homemart_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Add item to cart
  const addToCart = (product) => {
    console.log(" Add to cart Item : ", product);
    setCartItems((prevItems) => {
      const existingItem = prevItems.find(
        (item) => item.productId === product.productId,
      );

      if (existingItem) {
        // Increase quantity if already in cart
        toast.success("Quantity updated in cart!");
        return prevItems.map((item) =>
          item.productId === product.productId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      } else {
        // Add new item
        toast.success("Added to cart!");
        return [...prevItems, { ...product, quantity: 1 }];
      }
    });
  };

  // const clearCart = () => {};

  // Remove item from cart
  const removeFromCart = (productId) => {
    //console.log(" Removeing Product Id : ", productId);
    setCartItems((prevItems) =>
      prevItems.filter((item) => item.productId !== productId),
    );
    toast.success("Removed from cart!");
  };

  // Update quantity
  const updateQuantity = (productId, newQuantity) => {
    //console.log(" productId : ", productId);
    //console.log(" product new Quantity : ", newQuantity);
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.productId === productId
          ? { ...item, quantity: newQuantity }
          : item,
      ),
    );
  };

  // Clear cart
  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem("homemart_cart");
    toast.success("Cart cleared!");
  };

  // Calculate total
  const getCartTotal = () => {
    return cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0,
    );
  };

  // Get total items count
  const getCartCount = () => {
    return cartItems.reduce((count, item) => count + item.quantity, 0);
  };

  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getCartTotal,
    getCartCount,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

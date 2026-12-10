
import { createContext, useState, useEffect, useContext } from "react";
import { AuthContext } from "./AuthContext";

// Create Context
export const CartContext = createContext(null);

// Create Provider
function CartProvider({ children }) {
  const { user } = useContext(AuthContext);
  const storageKey = user ? `cart_${user.id || user._id}` : "cart_guest";

  const [cartItems, setCartItems] = useState(() => {
    const saved = localStorage.getItem(storageKey);
    return saved ? JSON.parse(saved) : [];
  });

  // Reload this user's cart whenever logged-in user changes
  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    setCartItems(saved ? JSON.parse(saved) : []);
  }, [storageKey]);

  // Save changes to this user's cart
  useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(cartItems));
  }, [storageKey, cartItems]);

  // Add Product to Cart
  const addToCart = (product, qty = 1) => {
    setCartItems((prevItems) => {
      const existingProduct = prevItems.find(
        (item) => item._id === product._id
      );

      if (existingProduct) {
        return prevItems.map((item) =>
          item._id === product._id
            ? { ...item, quantity: item.quantity + qty }
            : item
        );
      }

      return [
        ...prevItems,
        {
          ...product,
          quantity: qty,
        },
      ];
    });
  };

  // Remove Product from Cart
  const removeFromCart = (productId) => {
    setCartItems((prevItems) =>
      prevItems.filter((item) => item._id !== productId)
    );
  };

  // Update Product Quantity
  const updateQuantity = (productId, quantity) => {
    if (quantity < 1) return;

    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item._id === productId
          ? { ...item, quantity }
          : item
      )
    );
  };

  // Clear Complete Cart
  const clearCart = () => {
    setCartItems([]);
  };

  // Calculate Total Items
  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // Calculate Cart Total
  const cartTotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        cartCount,
        cartTotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export default CartProvider;

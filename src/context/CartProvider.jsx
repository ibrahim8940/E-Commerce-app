import { useEffect, useState } from "react";
import { CartContext } from "./Cart.Context";
import { toast } from "react-toastify";

const CartProvider = ({ children }) => {
  // ✅ LOAD FROM LOCALSTORAGE ON FIRST LOAD
  const [cartItem, setCartItem] = useState(() => {
    const storedCart = localStorage.getItem("cart");
    return storedCart ? JSON.parse(storedCart) : [];
  });

  // ✅ SAVE TO LOCALSTORAGE WHEN CART CHANGES
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItem));
  }, [cartItem]);

  // ➕ ADD TO CART
  const addToCart = (product) => {
    let isNewItem = true;

    setCartItem((prev) => {
      const existingItem = prev.find((item) => item.id === product.id);

      if (existingItem) {
        isNewItem = false;
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });

    isNewItem
      ? toast.success("Product added to cart 🛒")
      : toast.info("Quantity increased ➕");
  };

  // ➕ INCREASE
  const increaseQty = (id) => {
    setCartItem((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );

    toast.info("Quantity increased ➕", { autoClose: 800 });
  };

  // ➖ DECREASE
  const decreaseQty = (id) => {
    const item = cartItem.find((i) => i.id === id);
    if (!item) return;

    if (item.quantity === 1) {
      toast.error("Item removed from cart ❌");
      setCartItem((prev) => prev.filter((i) => i.id !== id));
    } else {
      toast.warning("Quantity decreased ➖", { autoClose: 800 });
      setCartItem((prev) =>
        prev.map((i) => (i.id === id ? { ...i, quantity: i.quantity - 1 } : i))
      );
    }
  };

  // ❌ REMOVE ITEM
  const removeItem = (id) => {
    setCartItem((prev) => prev.filter((item) => item.id !== id));
    toast.error("Item removed from cart ❌");
  };

  return (
    <CartContext.Provider
      value={{
        cartItem,
        addToCart,
        increaseQty,
        decreaseQty,
        removeItem,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;

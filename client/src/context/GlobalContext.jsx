import { createContext, useState } from "react";
import product_data from "../assets/Products_Data";

export const GlobalContext = createContext();

const ContextProvider = ({ children }) => {
  const product_data_all = product_data;

  // 🛒 Cart State
  const [cart, setCart] = useState([]);

  // ➕ Add to Cart
  const addToCart = (product, variant) => {
    const existingItem = cart.find(
      (item) =>
        item.id === product.id &&
        item.variant.label === variant.label
    );

    if (existingItem) {
      setCart(
        cart.map((item) =>
          item.id === product.id &&
          item.variant.label === variant.label
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([
        ...cart,
        {
          id: product.id,
          title: product.title,
          thumbnail: product.thumbnail,
          price: variant.price,
          variant,
          qty: 1,
        },
      ]);
    }
  };

  // ➖ Decrease Quantity
  const decreaseQty = (id, label) => {
    setCart(
      cart
        .map((item) =>
          item.id === id && item.variant.label === label
            ? { ...item, qty: item.qty - 1 }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  // ❌ Remove Item
  const removeFromCart = (id, label) => {
    setCart(
      cart.filter(
        (item) =>
          !(item.id === id && item.variant.label === label)
      )
    );
  };

  // 💰 Total Price
  const cartTotal = cart.reduce(
    (total, item) => total + item.price * item.qty,
    0
  );

  return (
    <GlobalContext.Provider
      value={{
        product_data_all,
        cart,
        addToCart,
        decreaseQty,
        removeFromCart,
        cartTotal,
      }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export default ContextProvider;

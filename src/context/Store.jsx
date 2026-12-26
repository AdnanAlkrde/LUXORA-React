import { createContext, useContext, useEffect, useRef, useState } from "react";

const StoreContext = createContext();

// useStore is intentionally exported alongside StoreProvider.
// eslint-disable-next-line react-refresh/only-export-components
export const useStore = () => useContext(StoreContext);

function useStored(key) {
  const [value, setValue] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => localStorage.setItem(key, JSON.stringify(value)), [key, value]);

  return [value, setValue];
}

export function StoreProvider({ children }) {
  const [cart, setCart] = useStored("luxoraCart");
  const [wishlist, setWishlist] = useStored("luxoraWishlist");

  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("luxoraCurrentUser") ||
        sessionStorage.getItem("luxoraCurrentUser")
      );
    } catch {
      return null;
    }
  });

  const login = (u, remember) => {
    (remember ? localStorage : sessionStorage).setItem(
      "luxoraCurrentUser",
      JSON.stringify(u)
    );
    setUser(u);
  };

  const logout = () => {
    localStorage.removeItem("luxoraCurrentUser");
    sessionStorage.removeItem("luxoraCurrentUser");
    setUser(null);
  };

  const clearCart = () => setCart([]);

  const [toast, setToast] = useState({ text: "", show: false });
  const timer = useRef();

  const showToast = (text) => {
    setToast({ text, show: true });
    clearTimeout(timer.current);
    timer.current = setTimeout(
      () => setToast((t) => ({ ...t, show: false })),
      2500
    );
  };

  const addToCart = (id) => {
    setCart((c) =>
      c.some((i) => i.id === id)
        ? c.map((i) =>
            i.id === id ? { ...i, quantity: i.quantity + 1 } : i
          )
        : [...c, { id, quantity: 1 }]
    );

    showToast("Product added to cart successfully!");
  };

  const removeFromCart = (id) => {
    setCart((c) => c.filter((i) => i.id !== id));
    showToast("Product removed from cart");
  };

  const changeQuantity = (id, amount) => {
    const item = cart.find((i) => i.id === id);

    if (item.item + amount <= 0) return removeFromCart(id);

    setCart((c) =>
      c.map((i) =>
        i.id === id ? { ...i, quantity: i.quantity + amount } : i
      )
    );
  };

  const toggleWishlist = (id) => {
    const has = wishlist.includes(id);

    setWishlist(
      has ? wishlist.filter((x) => x !== id) : [...wishlist, id]
    );

    showToast(
      has
        ? "Product removed from wishlist"
        : "Product added to wishlist!"
    );
  };

  return (
    <StoreContext.Provider
      value={{
        user,
        login,
        logout,
        clearCart,
        cart,
        wishlist,
        addToCart,
        removeFromCart,
        changeQuantity,
        toggleWishlist,
        showToast,
      }}
    >
      {children}
      <div className={`toast ${toast.show ? "show" : ""}`}>
        {toast.text}
      </div>
    </StoreContext.Provider>
  );
}

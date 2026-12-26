import { createContext, useContext, useEffect, useMemo, useState } from "react";

const CartContext = createContext(null);
const STORAGE_KEY = "ochoq_olov_cart_v1";

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage quota errors
    }
  }, [items]);

  function addToCart(product, quantity = 1) {
    if (!product) return;
    const itemId = product.id ?? product.name;
    const safeQty = Math.max(1, Number(quantity) || 1);
    const safePrice = Number(product.price) || 0;

    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (entry) => (entry.id ?? entry.name) === itemId
      );

      if (existingIndex > -1) {
        return prev.map((entry, idx) =>
          idx === existingIndex
            ? {
                ...entry,
                price: Number(entry.price) || safePrice,
                qty: (Number(entry.qty) || 1) + safeQty,
              }
            : entry
        );
      }

      return [
        ...prev,
        {
          id: itemId,
          name: product.name || "Taom",
          price: safePrice,
          image: product.image || "",
          category: product.category || "",
          qty: safeQty,
        },
      ];
    });
  }

  function updateQty(id, nextQty) {
    const qty = Number(nextQty) || 0;
    if (qty <= 0) {
      removeFromCart(id);
      return;
    }
    setItems((prev) =>
      prev.map((entry) =>
        (entry.id ?? entry.name) === id ? { ...entry, qty } : entry
      )
    );
  }

  function removeFromCart(id) {
    setItems((prev) =>
      prev.filter((entry) => (entry.id ?? entry.name) !== id)
    );
  }

  function clearCart() {
    setItems([]);
  }

  const totalCount = useMemo(
    () => items.reduce((sum, entry) => sum + (Number(entry.qty) || 1), 0),
    [items]
  );

  const subtotal = useMemo(
    () =>
      items.reduce(
        (sum, entry) =>
          sum + (Number(entry.price) || 0) * (Number(entry.qty) || 1),
        0
      ),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      cartItems: items,
      totalCount,
      subtotal,
      addToCart,
      updateQty,
      removeFromCart,
      clearCart,
    }),
    [items, totalCount, subtotal]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    return {
      items: [],
      cartItems: [],
      totalCount: 0,
      subtotal: 0,
      addToCart: () => {},
      updateQty: () => {},
      removeFromCart: () => {},
      clearCart: () => {},
    };
  }
  return ctx;
}
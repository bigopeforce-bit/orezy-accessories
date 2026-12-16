"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { CartLine, Product } from "@/lib/types";

type StoreContextValue = {
  cart: CartLine[];
  wishlist: number[];
  cartCount: number;
  subtotal: number;
  addToCart: (product: Product, quantity?: number, color?: string, size?: string) => void;
  removeFromCart: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (id: number) => void;
  isWishlisted: (id: number) => boolean;
  toast: string;
  notify: (message: string) => void;
};

const StoreContext = createContext<StoreContextValue | null>(null);

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const value = localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [toast, setToast] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setCart(read<CartLine[]>("orezy_cart", []));
    setWishlist(read<number[]>("orezy_wishlist", []));
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) localStorage.setItem("orezy_cart", JSON.stringify(cart));
  }, [cart, ready]);
  useEffect(() => {
    if (ready) localStorage.setItem("orezy_wishlist", JSON.stringify(wishlist));
  }, [wishlist, ready]);

  const notify = useCallback((message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2600);
  }, []);

  const addToCart = useCallback(
    (product: Product, quantity = 1, color?: string, size?: string) => {
      const key = `${product.id}-${color ?? ""}-${size ?? ""}`;
      setCart((current) => {
        const found = current.find((l) => l.key === key);
        if (found) {
          return current.map((l) =>
            l.key === key ? { ...l, quantity: Math.min(l.quantity + quantity, Math.max(l.stock, 1)) } : l
          );
        }
        return [
          ...current,
          {
            key,
            productId: product.id,
            name: product.name,
            slug: product.slug,
            price: product.price,
            image: product.images[0] ?? "",
            quantity: Math.max(1, Math.min(quantity, Math.max(product.stock, 1))),
            color,
            size,
            stock: product.stock,
          },
        ];
      });
      notify(`${product.name} added to your bag`);
    },
    [notify]
  );

  const removeFromCart = useCallback((key: string) => setCart((c) => c.filter((l) => l.key !== key)), []);
  const updateQuantity = useCallback(
    (key: string, quantity: number) =>
      setCart((c) =>
        c.map((l) => (l.key === key ? { ...l, quantity: Math.max(1, Math.min(quantity, Math.max(l.stock, 1))) } : l))
      ),
    []
  );
  const clearCart = useCallback(() => setCart([]), []);
  const toggleWishlist = useCallback(
    (id: number) => {
      setWishlist((w) => {
        const exists = w.includes(id);
        notify(exists ? "Removed from your wishlist" : "Saved to your wishlist");
        return exists ? w.filter((x) => x !== id) : [...w, id];
      });
    },
    [notify]
  );
  const isWishlisted = useCallback((id: number) => wishlist.includes(id), [wishlist]);

  const cartCount = cart.reduce((n, l) => n + l.quantity, 0);
  const subtotal = cart.reduce((n, l) => n + l.price * l.quantity, 0);

  const value = useMemo(
    () => ({
      cart,
      wishlist,
      cartCount,
      subtotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleWishlist,
      isWishlisted,
      toast,
      notify,
    }),
    [cart, wishlist, cartCount, subtotal, addToCart, removeFromCart, updateQuantity, clearCart, toggleWishlist, isWishlisted, toast, notify]
  );

  return (
    <StoreContext.Provider value={value}>
      {children}
      {toast && <div className="toast" role="status">{toast}</div>}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within StoreProvider");
  return ctx;
}

import { createContext, useContext, useState, useCallback } from "react";

const WishlistContext = createContext(null);

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error("useWishlist must be used within a WishlistProvider");
  return ctx;
}

export function WishlistProvider({ children }) {
  const [wishlistItems, setWishlistItems] = useState(() => {
    try {
      const saved = localStorage.getItem("aura_wishlist");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const isWishlisted = useCallback(
    (id) => wishlistItems.some((item) => item.id === id),
    [wishlistItems]
  );

  const toggleWishlist = useCallback((product) => {
    setWishlistItems((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      const updated = exists
        ? prev.filter((item) => item.id !== product.id)
        : [...prev, { id: product.id, name: product.name, imageUrl: product.imageUrl, price: product.price }];
      try {
        localStorage.setItem("aura_wishlist", JSON.stringify(updated));
      } catch { /* ignore quota errors */ }
      return updated;
    });
  }, []);

  const wishlistCount = wishlistItems.length;

  return (
    <WishlistContext.Provider value={{ wishlistItems, isWishlisted, toggleWishlist, wishlistCount }}>
      {children}
    </WishlistContext.Provider>
  );
}
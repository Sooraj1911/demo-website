"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { CartItem, Product, ProductVariant } from "@/types";

interface StoreContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  isCartOpen: boolean;
  isCheckoutOpen: boolean;
  quickViewProduct: Product | null;
  openCart: () => void;
  closeCart: () => void;
  openCheckout: () => void;
  closeCheckout: () => void;
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;
  addToCart: (
    product: Product,
    variant?: ProductVariant,
    quantity?: number,
    openDrawer?: boolean
  ) => void;
  buyNow: (
    product: Product,
    variant?: ProductVariant,
    quantity?: number
  ) => void;
  removeFromCart: (productId: string, variantId: string) => void;
  updateQuantity: (
    productId: string,
    variantId: string,
    quantity: number
  ) => void;
  clearCart: () => void;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(
    null
  );

  const openCart = useCallback(() => {
    setIsCheckoutOpen(false);
    setIsCartOpen(true);
  }, []);

  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const openCheckout = useCallback(() => {
    setIsCartOpen(false);
    setQuickViewProduct(null);
    setIsCheckoutOpen(true);
  }, []);

  const closeCheckout = useCallback(() => setIsCheckoutOpen(false), []);

  const openQuickView = useCallback((product: Product) => {
    setQuickViewProduct(product);
  }, []);

  const closeQuickView = useCallback(() => {
    setQuickViewProduct(null);
  }, []);

  const addToCart = useCallback(
    (
      product: Product,
      variant?: ProductVariant,
      quantity = 1,
      openDrawer = true
    ) => {
      const selectedVariant = variant ?? product.variants[0];
      setItems((prev) => {
        const existingIndex = prev.findIndex(
          (item) =>
            item.product.id === product.id &&
            item.variant.id === selectedVariant.id
        );
        if (existingIndex > -1) {
          const updated = [...prev];
          updated[existingIndex] = {
            ...updated[existingIndex],
            quantity: updated[existingIndex].quantity + quantity,
          };
          return updated;
        }
        return [
          ...prev,
          { product, variant: selectedVariant, quantity },
        ];
      });
      if (openDrawer) {
        setQuickViewProduct(null);
        setIsCartOpen(true);
      }
    },
    []
  );

  const buyNow = useCallback(
    (product: Product, variant?: ProductVariant, quantity = 1) => {
      addToCart(product, variant, quantity, false);
      setQuickViewProduct(null);
      setIsCartOpen(false);
      setIsCheckoutOpen(true);
    },
    [addToCart]
  );

  const removeFromCart = useCallback(
    (productId: string, variantId: string) => {
      setItems((prev) =>
        prev.filter(
          (item) =>
            !(
              item.product.id === productId &&
              item.variant.id === variantId
            )
        )
      );
    },
    []
  );

  const updateQuantity = useCallback(
    (productId: string, variantId: string, quantity: number) => {
      if (quantity <= 0) {
        removeFromCart(productId, variantId);
        return;
      }
      setItems((prev) =>
        prev.map((item) =>
          item.product.id === productId && item.variant.id === variantId
            ? { ...item, quantity }
            : item
        )
      );
    },
    [removeFromCart]
  );

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotal = useMemo(
    () =>
      items.reduce(
        (sum, item) => sum + item.product.priceInr * item.quantity,
        0
      ),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      totalItems,
      subtotal,
      isCartOpen,
      isCheckoutOpen,
      quickViewProduct,
      openCart,
      closeCart,
      openCheckout,
      closeCheckout,
      openQuickView,
      closeQuickView,
      addToCart,
      buyNow,
      removeFromCart,
      updateQuantity,
      clearCart,
    }),
    [
      items,
      totalItems,
      subtotal,
      isCartOpen,
      isCheckoutOpen,
      quickViewProduct,
      openCart,
      closeCart,
      openCheckout,
      closeCheckout,
      openQuickView,
      closeQuickView,
      addToCart,
      buyNow,
      removeFromCart,
      updateQuantity,
      clearCart,
    ]
  );

  return (
    <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error("useStore must be used within a StoreProvider");
  }
  return ctx;
}

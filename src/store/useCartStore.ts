import { create } from "zustand";
import { persist } from "zustand/middleware";
import { CartItem, Perfume, PerfumeSize } from "@/types/perfume";

interface CartState {
  items: CartItem[];
  isOpen: boolean;
  toastMessage: string | null;
  openBag: () => void;
  closeBag: () => void;
  addItem: (
    perfume: Perfume,
    size?: PerfumeSize,
    quantity?: number,
    openDrawer?: boolean
  ) => void;
  removeItem: (perfumeId: string, ml: number) => void;
  updateQuantity: (perfumeId: string, ml: number, quantity: number) => void;
  clearCart: () => void;
  dismissToast: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isOpen: false,
      toastMessage: null,

      openBag: () => set({ isOpen: true }),
      closeBag: () => set({ isOpen: false }),
      dismissToast: () => set({ toastMessage: null }),

      addItem: (perfume, size, quantity = 1, openDrawer = true) => {
        const chosenSize = size ?? perfume.sizes[perfume.sizes.length - 1];
        const current = get().items;
        const idx = current.findIndex(
          (i) => i.perfume.id === perfume.id && i.size.ml === chosenSize.ml
        );

        let nextItems: CartItem[];
        if (idx > -1) {
          nextItems = current.map((item, i) =>
            i === idx
              ? { ...item, quantity: item.quantity + quantity }
              : item
          );
        } else {
          nextItems = [
            ...current,
            { perfume, size: chosenSize, quantity },
          ];
        }

        set({
          items: nextItems,
          isOpen: openDrawer,
          toastMessage: `Added ${perfume.name} (${chosenSize.label}) to Bag`,
        });
      },

      removeItem: (perfumeId, ml) =>
        set((state) => ({
          items: state.items.filter(
            (i) => !(i.perfume.id === perfumeId && i.size.ml === ml)
          ),
        })),

      updateQuantity: (perfumeId, ml, quantity) => {
        if (quantity <= 0) {
          get().removeItem(perfumeId, ml);
          return;
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.perfume.id === perfumeId && i.size.ml === ml
              ? { ...i, quantity }
              : i
          ),
        }));
      },

      clearCart: () => set({ items: [] }),
    }),
    {
      name: "maison-kova-bag",
      partialize: (state) => ({ items: state.items }),
    }
  )
);

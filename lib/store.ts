// Global store of the app, made with Zustand.
// The cart is kept here so every page can use it, and it is
// saved in localStorage so the cart survives a page refresh.

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { products } from "./products";

export type CartItem = {
  id: number;
  qty: number;
};

type CartStore = {
  items: CartItem[];
  drawerOpen: boolean;
  toast: string;
  addToCart: (id: number, qty?: number) => void;
  removeFromCart: (id: number) => void;
  updateQty: (id: number, qty: number) => void;
  clearCart: () => void;
  setDrawerOpen: (open: boolean) => void;
  showToast: (message: string) => void;
  hideToast: () => void;
};

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      drawerOpen: false,
      toast: "",

      // add a product to the cart (or increase its quantity)
      addToCart: (id, qty = 1) => {
        const items = [...get().items];
        let found = false;
        for (let i = 0; i < items.length; i++) {
          if (items[i].id === id) {
            items[i] = { id: id, qty: items[i].qty + qty };
            found = true;
          }
        }
        if (!found) {
          items.push({ id: id, qty: qty });
        }
        set({ items: items });
        get().showToast("Added to Cart");
      },

      // remove a product from the cart completely
      removeFromCart: (id) => {
        const items = get().items.filter((item) => item.id !== id);
        set({ items: items });
        get().showToast("Removed from Cart");
      },

      // change the quantity of one cart item
      updateQty: (id, qty) => {
        if (qty <= 0) {
          get().removeFromCart(id);
          return;
        }
        const items = get().items.map((item) =>
          item.id === id ? { id: id, qty: qty } : item
        );
        set({ items: items });
      },

      clearCart: () => set({ items: [] }),

      setDrawerOpen: (open) => set({ drawerOpen: open }),

      // small toast message at the bottom of the screen
      showToast: (message) => {
        set({ toast: message });
        setTimeout(() => {
          if (get().toast === message) {
            set({ toast: "" });
          }
        }, 2000);
      },
      hideToast: () => set({ toast: "" })
    }),
    {
      name: "shophub-cart", // the localStorage key
      partialize: (state) => ({ items: state.items }) // only save the items
    }
  )
);

// total number of items in the cart
export function cartCount(items: CartItem[]) {
  let count = 0;
  for (let i = 0; i < items.length; i++) {
    count = count + items[i].qty;
  }
  return count;
}

// total price of the cart
export function cartTotal(items: CartItem[]) {
  let total = 0;
  for (let i = 0; i < items.length; i++) {
    for (let j = 0; j < products.length; j++) {
      if (products[j].id === items[i].id) {
        total = total + products[j].price * items[i].qty;
      }
    }
  }
  return total;
}

// show a price like $299
export function formatPrice(price: number) {
  return "$" + price;
}

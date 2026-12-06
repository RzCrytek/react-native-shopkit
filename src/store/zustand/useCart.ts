import { create } from "zustand";
import type { Product } from "../../domain/product";

export interface ProductCart extends Product {
  quantity: number;
}

interface CartState {
  cart: ProductCart[];
  addToCart: (product: ProductCart) => void;
  removeFromCart: (productId: string) => void;
  updateQuantityCart: (productId: string, quantity: number) => void;
  clearCart: () => void;
}

const useCartStore = create<CartState>((set) => ({
  cart: [],
  addToCart: (product) => set((state) => ({ cart: [...state.cart, product] })),
  removeFromCart: (productId: string) => {
    return set((state) => ({
      cart: state.cart.filter(({ id }) => id !== productId),
    }));
  },
  updateQuantityCart: (productId: string, quantity: number) => {
    return set((state) => ({
      cart: state.cart.map((product) => (product.id === productId ? { ...product, quantity } : product)),
    }));
  },
  clearCart: () => set({ cart: [] }),
}));

export default useCartStore;

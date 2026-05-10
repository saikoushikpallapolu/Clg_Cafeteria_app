import { create } from 'zustand';

interface StoreState {
  selectedSlot: any | null;
  setSelectedSlot: (slot: any) => void;
  cart: any[];
  addToCart: (item: any) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  adminStall: string;
  setAdminStall: (stall: string) => void;
}

export const useStore = create<StoreState>((set) => ({
  selectedSlot: null,
  setSelectedSlot: (slot) => set({ selectedSlot: slot }),
  cart: [],
  adminStall: 'All Stalls',
  setAdminStall: (stall) => set({ adminStall: stall }),
  addToCart: (item) => set((state) => {
    const existing = state.cart.find((i) => i.id === item.id);
    if (existing) {
      return {
        cart: state.cart.map((i) => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i)
      };
    }
    return { cart: [...state.cart, { ...item, quantity: 1 }] };
  }),
  removeFromCart: (itemId) => set((state) => ({
    cart: state.cart.filter((i) => i.id !== itemId)
  })),
  updateQuantity: (itemId, quantity) => set((state) => ({
    cart: quantity <= 0 
      ? state.cart.filter((i) => i.id !== itemId)
      : state.cart.map((i) => i.id === itemId ? { ...i, quantity } : i)
  })),
  clearCart: () => set({ cart: [] }),
}));

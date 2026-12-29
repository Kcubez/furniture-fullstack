import { int } from "zod";
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { immer } from "zustand/middleware/immer";

interface CardItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

interface CardState {
  carts: CardItem[];
}

interface CardActions {
  getTotalItems: () => number;
  getTotalPrice: () => number;
  addItem: (item: CardItem) => void;
  updateItem: (id: number, quantity: number) => void;
  removeItem: (id: number) => void;
  clearCart: () => void;
}

const initialState: CardState = {
  carts: [],
};

export const useCardStore = create<CardState & CardActions>()(
  persist(
    immer((set, get) => ({
      ...initialState,
      getTotalItems: () => {
        const { carts } = get();
        return carts.reduce((total, product) => total + product.quantity, 0);
      },
      getTotalPrice: () => {
        const { carts } = get();
        return carts.reduce(
          (total, product) => total + product.quantity * product.price,
          0,
        );
      },

      addItem: (item) =>
        set((state) => {
          const existingItem = state.carts.find((i) => i.id === item.id);
          if (existingItem) {
            existingItem.quantity = item.quantity || 1;
          } else {
            state.carts.push({ ...item, quantity: item.quantity || 1 }); // {id, name, price, quantity, image}
          }
          // state.carts.push()
        }),

      updateItem: (id, quantity) =>
        set((state) => {
          const item = state.carts.find((i) => i.id === id);
          if (item) {
            item.quantity = quantity;
          }
        }),

      removeItem: (id) =>
        set((state) => {
          state.carts = state.carts.filter((item) => item.id !== id);
        }),

      clearCart: () => set(initialState),
    })),
    {
      name: "card-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

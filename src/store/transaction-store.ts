import { create } from "zustand";

interface TransactionItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

interface TransactionStore {
  items: TransactionItem[];

  increaseQuantity: (item: {
    id: string;
    name: string;
    price: number;
  }) => void;

  decreaseQuantity: (id: string) => void;

  clearTransaction: () => void;
}

export const useTransactionStore =
  create<TransactionStore>((set) => ({
    items: [],

    increaseQuantity: (item) =>
      set((state) => {
        const existingItem = state.items.find(
          (i) => i.id === item.id
        );

        if (existingItem) {
          return {
            items: state.items.map((i) =>
              i.id === item.id
                ? {
                    ...i,
                    quantity: i.quantity + 1,
                  }
                : i
            ),
          };
        }

        return {
          items: [
            ...state.items,
            {
              ...item,
              quantity: 1,
            },
          ],
        };
      }),

    decreaseQuantity: (id) =>
      set((state) => ({
        items: state.items
          .map((item) =>
            item.id === id
              ? {
                  ...item,
                  quantity: item.quantity - 1,
                }
              : item
          )
          .filter((item) => item.quantity > 0),
      })),

    clearTransaction: () =>
      set({
        items: [],
      }),
  }));
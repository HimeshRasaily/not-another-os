import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface SavedTransaction {
  id: string;

  items: {
    id: string;
    name: string;
    price: number;
    quantity: number;
  }[];

  totalAmount: number;

  paymentType: string;

  createdAt: string;
}

interface SalesHistoryStore {
  transactions: SavedTransaction[];

  addTransaction: (
    transaction: SavedTransaction
  ) => void;
}

export const useSalesHistoryStore =
  create<SalesHistoryStore>()(
    persist(
      (set) => ({
        transactions: [],

        addTransaction: (transaction) =>
          set((state) => ({
            transactions: [
              transaction,
              ...state.transactions,
            ],
          })),
      }),
      {
        name: "not-another-os-sales-history",
      }
    )
  );
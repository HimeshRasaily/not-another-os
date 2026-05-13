import { create } from "zustand";
import { persist } from "zustand/middleware";

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
}

interface MenuStore {
  menuItems: MenuItem[];

  addMenuItem: (item: MenuItem) => void;

  removeMenuItem: (id: string) => void;
}

export const useMenuStore = create<MenuStore>()(
  persist(
    (set) => ({
      menuItems: [],

      addMenuItem: (item) =>
        set((state) => ({
          menuItems: [...state.menuItems, item],
        })),

      removeMenuItem: (id) =>
        set((state) => ({
          menuItems: state.menuItems.filter(
            (item) => item.id !== id
          ),
        })),
    }),
    {
      name: "not-another-os-menu",
    }
  )
);
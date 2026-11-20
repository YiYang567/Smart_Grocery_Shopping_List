import { createContext, useContext, useState, type ReactNode } from "react";

import type {
  ShoppingItemData,
  ShoppingItemInput,
} from "../types/shoppingItem";

type ShoppingItemsContextType = {
  items: ShoppingItemData[];
  addItem: (input: ShoppingItemInput) => void;
  updateItem: (id: string, input: ShoppingItemInput) => void;
  deleteItem: (id: string) => void;
  togglePurchased: (id: string) => void;
};

const ShoppingItemsContext = createContext<ShoppingItemsContextType | null>(
  null,
);

const INITIAL_ITEMS: ShoppingItemData[] = [
  {
    id: "test-1",
    listId: "test",
    name: "Semi-skimmed milk",
    quantity: 2,
    category: "Dairy",
    unitPrice: 2.99,
    estimatedPrice: 5.98,
    isPurchased: false,
  },
  {
    id: "test-2",
    listId: "test",
    name: "Wheat toast",
    quantity: 1,
    category: "Bakery",
    unitPrice: 3.49,
    estimatedPrice: 3.49,
    isPurchased: true,
  },
  {
    id: "weekly-1",
    listId: "1",
    name: "Semi-skimmed milk",
    quantity: 2,
    category: "Dairy",
    unitPrice: 2.99,
    estimatedPrice: 5.98,
    isPurchased: false,
  },
  {
    id: "weekly-2",
    listId: "1",
    name: "Wheat toast",
    quantity: 1,
    category: "Bakery",
    unitPrice: 3.49,
    estimatedPrice: 3.49,
    isPurchased: true,
  },
  {
    id: "weekend-1",
    listId: "2",
    name: "Salmon",
    quantity: 1,
    category: "Seafood",
    unitPrice: 12.5,
    estimatedPrice: 12.5,
    isPurchased: false,
  },
];

export function ShoppingItemsProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ShoppingItemData[]>(INITIAL_ITEMS);

  const addItem = (input: ShoppingItemInput) => {
    const newItem: ShoppingItemData = {
      ...input,
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      isPurchased: false,
    };

    setItems((current) => [...current, newItem]);
  };

  const updateItem = (id: string, input: ShoppingItemInput) => {
    setItems((current) =>
      current.map((item) => (item.id === id ? { ...item, ...input } : item)),
    );
  };

  const deleteItem = (id: string) => {
    setItems((current) => current.filter((item) => item.id !== id));
  };

  const togglePurchased = (id: string) => {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, isPurchased: !item.isPurchased } : item,
      ),
    );
  };

  return (
    <ShoppingItemsContext.Provider
      value={{
        items,
        addItem,
        updateItem,
        deleteItem,
        togglePurchased,
      }}
    >
      {children}
    </ShoppingItemsContext.Provider>
  );
}

export function useShoppingItems() {
  const context = useContext(ShoppingItemsContext);

  if (!context) {
    throw new Error(
      "useShoppingItems must be used within ShoppingItemsProvider",
    );
  }

  return context;
}

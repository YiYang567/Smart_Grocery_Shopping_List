import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";

export type ShoppingList = {
  id: string;
  title: string;
};

type ShoppingListsContextType = {
  shoppingLists: ShoppingList[];
  addList: (title: string) => void;
  updateList: (id: string, title: string) => void;
  deleteList: (id: string) => void;
};

const ShoppingListsContext =
  createContext<ShoppingListsContextType | null>(null);

const INITIAL_LISTS: ShoppingList[] = [
  { id: "1", title: "Weekly Groceries" },
  { id: "2", title: "Weekend Shopping" },
];

export function ShoppingListsProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [shoppingLists, setShoppingLists] =
    useState<ShoppingList[]>(INITIAL_LISTS);

  const addList = useCallback((title: string) => {
    const newList: ShoppingList = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      title: title.trim(),
    };

    setShoppingLists((current) => [...current, newList]);
  }, []);

  const updateList = (id: string, title: string) => {
    setShoppingLists((current) =>
      current.map((list) =>
        list.id === id ? { ...list, title: title.trim() } : list,
      ),
    );
  };

  const deleteList = (id: string) => {
    setShoppingLists((current) =>
      current.filter((list) => list.id !== id),
    );
  };

  return (
    <ShoppingListsContext.Provider
      value={{
        shoppingLists,
        addList,
        updateList,
        deleteList,
      }}
    >
      {children}
    </ShoppingListsContext.Provider>
  );
}

export function useShoppingLists() {
  const context = useContext(ShoppingListsContext);

  if (!context) {
    throw new Error(
      "useShoppingLists must be used within ShoppingListsProvider",
    );
  }

  return context;
}

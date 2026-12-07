import {
  createContext,
  useContext,
  useCallback,
  type ReactNode,
} from "react";

import { useAccountScopedStorage } from "../hooks/useAccountScopedStorage";

export type ShoppingList = {
  id: string;
  title: string;
};

type ShoppingListsContextType = {
  shoppingLists: ShoppingList[];
  isLoading: boolean;
  loadError: string | null;
  saveError: string | null;
  retryLoad: () => void;
  retrySave: () => void;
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

function isShoppingList(value: unknown): value is ShoppingList {
  return (
    typeof value === "object" &&
    value !== null &&
    "id" in value &&
    typeof value.id === "string" &&
    "title" in value &&
    typeof value.title === "string"
  );
}

function parseShoppingLists(value: unknown): ShoppingList[] {
  if (!Array.isArray(value) || !value.every(isShoppingList)) {
    throw new Error("Stored shopping lists have an invalid format.");
  }

  return value;
}

export function ShoppingListsProvider({
  children,
}: {
  children: ReactNode;
}) {
  const {
    value: shoppingLists,
    setValue: setShoppingLists,
    isLoading,
    loadError,
    saveError,
    retryLoad,
    retrySave,
  } = useAccountScopedStorage(
    "shopping-lists",
    INITIAL_LISTS,
    parseShoppingLists,
  );

  const addList = useCallback(
    (title: string) => {
      const newList: ShoppingList = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
        title: title.trim(),
      };

      setShoppingLists((current) => [...current, newList]);
    },
    [setShoppingLists],
  );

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
        isLoading,
        loadError,
        saveError,
        retryLoad,
        retrySave,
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

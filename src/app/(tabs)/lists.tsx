import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, Text, View } from "react-native";
import ShoppingListCard from "../../components/ShoppingListCard";
import { useShoppingItems } from "../../context/shoppingItemsContext";
import { useTheme } from "../../context/themeContext";

type ShoppingList = {
  id: string;
  title: string;
  itemCount: number;
};

export default function Lists() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const router = useRouter();
  const { newList } = useLocalSearchParams<{ newList?: string }>();

  const [shoppingLists, setShoppingLists] = useState<ShoppingList[]>([
    { id: "1", title: "Weekly Groceries", itemCount: 5 },
    { id: "2", title: "Weekend Shopping", itemCount: 3 },
  ]);
  const { items } = useShoppingItems();

  useEffect(() => {
    if (typeof newList === "string" && newList.trim()) {
      setShoppingLists((currentLists) => [
        ...currentLists,
        {
          id: Date.now().toString(),
          title: newList.trim(),
          itemCount: 0,
        },
      ]);

      router.setParams({ newList: undefined });
    }
  }, [newList, router]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>
        {t("listsScreen.title")}
      </Text>

      <Text style={[styles.subtitle, { color: colors.mutedText }]}>
        {t("listsScreen.subtitle")}
      </Text>

      <Pressable
        style={[styles.createButton, { backgroundColor: colors.primary }]}
        onPress={() => router.push("/list/create")}
      >
        <Text style={[styles.buttonText, { color: colors.onPrimary }]}>
          + Create New List
        </Text>
      </Pressable>

      {shoppingLists.map((list) => (
        <ShoppingListCard
          key={list.id}
          title={list.title}
          itemCount={items.filter((item) => item.listId === list.id).length}
          onPress={() =>
            router.push({
              pathname: "/list/[id]",
              params: {
                id: list.id,
                title: list.title,
                itemCount: list.itemCount.toString(),
              },
            })
          }
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
  },
  createButton: {
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});

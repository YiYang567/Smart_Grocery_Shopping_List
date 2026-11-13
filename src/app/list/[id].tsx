import { Stack, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Alert, FlatList, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import EmptyState from "../../components/EmptyState";
import ListHeader from "../../components/ListHeader";
import PriceSummary from "../../components/PriceSummary";
import ShoppingItem from "../../components/ShoppingItem";
import { useTheme } from "../../context/themeContext";

const MOCK_ITEMS = [
  {
    id: "1",
    listId: "1",
    name: "Semi-skimmed milk",
    quantity: 2,
    category: "Dairy",
    estimatedPrice: 5.99,
    isPurchased: false,
  },
  {
    id: "2",
    listId: "1",
    name: "Wheat toast",
    quantity: 1,
    category: "Bakery",
    estimatedPrice: 3.49,
    isPurchased: true,
  },
  {
    id: "3",
    listId: "2",
    name: "Salmon",
    quantity: 1,
    category: "Seafood",
    estimatedPrice: 12.5,
    isPurchased: false,
  },
];

export default function ListDetailsScreen() {
  const { id, title, itemCount } = useLocalSearchParams<{
    id: string;
    title?: string;
    itemCount?: string;
  }>();

  const { colors } = useTheme();
  const [items, setItems] = useState(MOCK_ITEMS);

  const listTitle = title || (
    id === "1"
      ? "Weekly Groceries"
      : id === "2"
        ? "Weekend Shopping"
        : "Shopping list"
  );

  const listItems = items.filter((item) => item.listId === id);

  const totalItems =
    itemCount !== undefined ? Number(itemCount) : listItems.length;

  const handleTogglePurchase = (itemId: string) => {
    setItems((current) =>
      current.map((item) =>
        item.id === itemId && item.listId === id
          ? { ...item, isPurchased: !item.isPurchased }
          : item,
      ),
    );
  };

  return (
    <SafeAreaView
      edges={["top", "bottom"]}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <Stack.Screen options={{ title: listTitle }} />

      <FlatList
        data={listItems}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View>
            <ListHeader
              title={listTitle}
              itemCount={totalItems}
            />

            <PriceSummary items={listItems} />
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            title="No items yet"
            message="Add items to your shopping list to get started."
          />
        }
        renderItem={({ item }) => (
          <ShoppingItem
            {...item}
            onTogglePurchase={handleTogglePurchase}
            onPress={(itemId) =>
              Alert.alert("Edit item", `Selected item: ${itemId}`)
            }
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 20,
  },
});

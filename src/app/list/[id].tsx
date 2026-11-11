import { Stack, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import { Alert, FlatList, StyleSheet, Text } from "react-native";

import { SafeAreaView } from "react-native-safe-area-context";
import PriceSummary from "../../components/PriceSummary";
import ShoppingItem from "../../components/ShoppingItem";
import { useTheme } from "../../context/themeContext";

const MOCK_ITEMS = [
  {
    id: "1",
    listId: "weekly",
    name: "Semi-skimmed milk",
    quantity: 2,
    category: "Dairy",
    estimatedPrice: 5.99,
    isPurchased: false,
  },
  {
    id: "2",
    listId: "weekly",
    name: "Wheat toast",
    quantity: 1,
    category: "Bakery",
    estimatedPrice: 3.49,
    isPurchased: true,
  },
  {
    id: "3",
    listId: "weekend",
    name: "Salmon",
    quantity: 1,
    category: "Seafood",
    estimatedPrice: 12.5,
    isPurchased: false,
  },
];

export default function ListDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useTheme();
  const [items, setItems] = useState(MOCK_ITEMS);

  const title =
    id === "weekly"
      ? "Weekly Groceries"
      : id === "weekend"
        ? "Weekend Shopping"
        : "Shopping list";

  // Only display items belonging to the selected list.
  const listItems = items.filter((item) => item.listId === id);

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
      <Stack.Screen options={{ title }} />

      <FlatList
        data={listItems}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <>
            <Text style={[styles.heading, { color: colors.text }]}>
              {title}
            </Text>

            <PriceSummary items={listItems} />
          </>
        }
        ListEmptyComponent={
          <Text style={[styles.empty, { color: colors.mutedText }]}>
            No items in this list.
          </Text>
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
    paddingVertical: 16,
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    marginHorizontal: 16,
    marginBottom: 16,
  },
  empty: {
    marginHorizontal: 16,
    fontSize: 16,
  },
});

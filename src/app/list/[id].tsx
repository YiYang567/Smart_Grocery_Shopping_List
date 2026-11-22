import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useShoppingItems } from "@/context/shoppingItemsContext";
import EmptyState from "../../components/EmptyState";
import ListHeader from "../../components/ListHeader";
import PriceSummary from "../../components/PriceSummary";
import ShoppingItem from "../../components/ShoppingItem";
import { useTheme } from "../../context/themeContext";

export default function ListDetailsScreen() {
  const router = useRouter();
  const { id, title } = useLocalSearchParams<{
    id: string;
    title?: string;
  }>();

  const { colors } = useTheme();
  const { items, togglePurchased } = useShoppingItems();

  const listTitle =
    title ||
    (id === "1"
      ? "Weekly Groceries"
      : id === "2"
        ? "Weekend Shopping"
        : "Shopping list");

  const listItems = items.filter((item) => item.listId === id);

  const handleAddItem = () => {
    router.push({
      pathname: "/add-item",
      params: { listId: id },
    });
  };

  const handleEditItem = (itemId: string) => {
    router.push({
      pathname: "/edit-item",
      params: { id: itemId },
    });
  };

  return (
    <SafeAreaView
      edges={["bottom", "left", "right"]}
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <Stack.Screen
        options={{
          title: listTitle,
          headerShown: true,
          headerTransparent: false,
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
        }}
      />

      <FlatList
        data={listItems}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.content}
        ListHeaderComponent={
          <View>
            <ListHeader title={listTitle} itemCount={listItems.length} />

            <Pressable
              accessibilityRole="button"
              onPress={handleAddItem}
              style={({ pressed }) => [
                styles.addButton,
                {
                  backgroundColor: colors.primary,
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
            >
              <Text style={[styles.addButtonText, { color: colors.onPrimary }]}>
                + Add Item
              </Text>
            </Pressable>

            <PriceSummary items={listItems} />
          </View>
        }
        ListEmptyComponent={
          <EmptyState
            title="No items yet"
            message="Tap Add Item to add your first item."
          />
        }
        renderItem={({ item }) => (
          <ShoppingItem
            {...item}
            onTogglePurchase={togglePurchased}
            onPress={handleEditItem}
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
    paddingBottom: 40,
  },
  addButton: {
    alignItems: "center",
    padding: 14,
    borderRadius: 10,
    marginBottom: 16,
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});

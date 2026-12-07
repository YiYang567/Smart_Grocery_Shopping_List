import PriceSummary from "@/components/PriceSummary";
import { Link, useRouter } from "expo-router";
import { FlatList, StyleSheet, Text, View } from "react-native";
import ShoppingItem from "../components/ShoppingItem";
import { useShoppingItems } from "../context/shoppingItemsContext";

export default function ItemTestScreen() {
  const router = useRouter();
  const { items, togglePurchased, updateItemImage } = useShoppingItems();

  const testItems = items.filter((item) => item.listId === "test");

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Checklist Test Preview</Text>
      <Link
        href={{
          pathname: "/add-item",
          params: { listId: "test" },
        }}
        style={{ padding: 16, color: "#2563EB", fontSize: 16 }}
      >
        + Add Item
      </Link>
      <FlatList
        data={testItems}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={<PriceSummary items={testItems} />}
        renderItem={({ item }) => (
          <ShoppingItem
            {...item}
            onTogglePurchase={togglePurchased}
            onImageChange={updateItemImage}
            onPress={(id) =>
              router.push({
                pathname: "/edit-item",
                params: { id },
              })
            }
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No items yet. Tap Add Item to create one.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC" },
  header: { fontSize: 24, fontWeight: "700", padding: 16, paddingTop: 60 },
  emptyText: {
    padding: 20,
    textAlign: "center",
    color: "#6B7280",
    fontSize: 16,
  },
});

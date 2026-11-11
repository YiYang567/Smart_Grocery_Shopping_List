import PriceSummary from "@/components/PriceSummary";
import { useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import ShoppingItem from "../components/ShoppingItem";

const MOCK_DATA = [
  {
    id: "1",
    name: "Semi-skimmed milk",
    quantity: 2,
    category: "dairy",
    estimatedPrice: 5.99,
    isPurchased: false,
  },
  {
    id: "2",
    name: "wheat toast",
    quantity: 1,
    category: "Baking",
    estimatedPrice: 3.49,
    isPurchased: true,
  },
  {
    id: "3",
    name: "salmon",
    quantity: 1,
    category: "seafood",
    estimatedPrice: 12.5,
    isPurchased: false,
  },
  {
    id: "4",
    name: "apple",
    quantity: 6,
    category: "fruit",
    estimatedPrice: 4.2,
    isPurchased: false,
  },
];

export default function ItemTestScreen() {
  const [items, setItems] = useState(MOCK_DATA);

  const handleTogglePurchase = (id: string) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isPurchased: !item.isPurchased } : item,
      ),
    );
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Checklist Test Preview</Text>
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={<PriceSummary items={items} />}
        renderItem={({ item }) => (
          <ShoppingItem
            {...item}
            onTogglePurchase={handleTogglePurchase}
            onPress={() => {}}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC" },
  header: { fontSize: 24, fontWeight: "700", padding: 16, paddingTop: 60 },
});

import { useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";

import { ThemeProvider } from "@/context/themeContext";
import ShoppingItem from "../components/ShoppingItem";

//  (Mock Data)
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

export default function TestListScreen() {
  const [items, setItems] = useState(MOCK_DATA);

  const handleTogglePurchase = (id: string) => {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, isPurchased: !item.isPurchased } : item,
      ),
    );
  };

  const handlePress = (id: string) => {
    console.log("Preparing to navigate to the edit page, product ID:", id);
  };

  return (
    <ThemeProvider>
      <View style={styles.container}>
        <View style={styles.headerContainer}>
          <Text style={styles.header}>Checklist Preview</Text>
        </View>

        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ShoppingItem
              id={item.id}
              name={item.name}
              quantity={item.quantity}
              category={item.category}
              estimatedPrice={item.estimatedPrice}
              isPurchased={item.isPurchased}
              onTogglePurchase={handleTogglePurchase}
              onPress={handlePress}
            />
          )}
          contentContainerStyle={styles.listContent}
        />
      </View>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  headerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    paddingTop: 60,
    paddingBottom: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: "700",
    color: "#222222",
  },
  listContent: {
    paddingBottom: 40,
  },
});

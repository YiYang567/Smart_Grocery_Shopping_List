import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useShoppingItems } from "@/context/shoppingItemsContext";
import { useState } from "react";
import EmptyState from "../../components/EmptyState";
import ItemCatalogPicker from "../../components/ItemCatalogPicker";
import ListHeader from "../../components/ListHeader";
import PriceSummary from "../../components/PriceSummary";
import ShoppingItem from "../../components/ShoppingItem";
import { useTheme } from "../../context/themeContext";
import { sharedStyles } from "../../styles/sharedStyles";

type ItemFilter = "All" | "Remaining" | "Purchased";

const FILTER_OPTIONS: ItemFilter[] = ["All", "Remaining", "Purchased"];

export default function ListDetailsScreen() {

  const router = useRouter();

  const { id: routeId, title } = useLocalSearchParams<{
    id: string | string[];
    title?: string | string[];
  }>();

  const id = Array.isArray(routeId) ? routeId[0] : routeId;
  const listTitleParam = Array.isArray(title) ? title[0] : title;

  const { colors } = useTheme();
  const { items, togglePurchased, updateItemImage } = useShoppingItems();

  const [activeFilter, setActiveFilter] = useState<ItemFilter>("All");

  const listTitle =
    listTitleParam ||
    (id === "1"
      ? "Weekly Groceries"
      : id === "2"
        ? "Weekend Shopping"
        : "Shopping list");

  const listItems = items.filter((item) => item.listId === id);

  // Filter items only for display.
  const filteredItems = listItems.filter((item) => {
    if (activeFilter === "Remaining") {
      return !item.isPurchased;
    }

    if (activeFilter === "Purchased") {
      return item.isPurchased;
    }

    return true;
  });

  const handleAddItem = () => {
    router.push({
      pathname: "/add-item",
      params: {
        listId: id,
        title: listTitle,
        itemCount: String(listItems.length),
      },
    });
  };

  const handleEditItem = (itemId: string) => {
    router.push({
      pathname: "/edit-item",
      params: { id: itemId },
    });
  };

  const renderFilterButton = (filter: ItemFilter) => {
    const isActive = activeFilter === filter;

    return (
      <Pressable
        key={filter}
        accessibilityRole="button"
        accessibilityLabel={`Filter ${filter.toLowerCase()} items`}
        accessibilityState={{ selected: isActive }}
        onPress={() => setActiveFilter(filter)}
        style={({ pressed }) => [
          styles.filterButton,
          {
            backgroundColor: isActive ? colors.primary : colors.card,
            borderColor: isActive ? colors.primary : colors.border,
            opacity: pressed ? 0.7 : 1,
          },
        ]}
      >
        <Text
          style={[
            styles.filterButtonText,
            {
              color: isActive ? colors.onPrimary : colors.text,
            },
          ]}
        >
          {filter}
        </Text>
      </Pressable>
    );
  };

  const renderEmptyComponent = () => {
    if (listItems.length === 0) {
      return (
        <View>
          <EmptyState
            title="No items yet"
            message="Tap Add Item or choose a product below to get started."
          />
          <ItemCatalogPicker listId={id} />
        </View>
      );
    }

    return (
      <Text style={[styles.noFilteredItemsText, { color: colors.text }]}>
        No {activeFilter.toLowerCase()} items.
      </Text>
    );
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
        data={filteredItems}
        keyExtractor={(item) => item.id}
        contentContainerStyle={sharedStyles.itemFormContent}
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
              <Text style={[sharedStyles.buttonText, { color: colors.onPrimary }]}>
                + Add Item
              </Text>
            </Pressable>

            {/* Item filters */}
            <View style={styles.filterContainer}>
              {FILTER_OPTIONS.map(renderFilterButton)}
            </View>

            <PriceSummary items={listItems} />
          </View>
        }
        ListEmptyComponent={renderEmptyComponent}
        renderItem={({ item }) => (
          <ShoppingItem
            {...item}
            onTogglePurchase={togglePurchased}
            onImageChange={updateItemImage}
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
  addButton: {
    alignItems: "center",
    padding: 14,
    borderRadius: 10,
    marginBottom: 16,
  },
  filterButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderWidth: 1,
    borderRadius: 10,
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: "600",
  },
  noFilteredItemsText: {
    textAlign: "center",
    padding: 20,
    fontSize: 16,
  },
  filterContainer: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 16,
  },
});

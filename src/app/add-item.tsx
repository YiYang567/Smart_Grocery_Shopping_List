import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import ProductCatalogPicker from "../components/ItemCatalogPicker";
import { useShoppingItems } from "../context/shoppingItemsContext";
import { useTheme } from "../context/themeContext";
import { ITEMS_CATALOG } from "../data/items";
import { sharedStyles } from "../styles/sharedStyles";

const ITEM_CATEGORIES = [
  { label: "Fruits", value: "Fruits", color: "#4CAF50" },
  { label: "Vegetables", value: "Vegetables", color: "#2E7D32" },
  { label: "Dairy", value: "Dairy", color: "#2196F3" },
  { label: "Meat & Fish", value: "Meat & Fish", color: "#F44336" },
  { label: "Bakery", value: "Bakery", color: "#FF9800" },
  { label: "Drinks", value: "Drinks", color: "#00BCD4" },
  { label: "Snacks", value: "Snacks", color: "#9C27B0" },
  { label: "Frozen Foods", value: "Frozen Foods", color: "#3F51B5" },
  { label: "Household", value: "Household", color: "#607D8B" },
  { label: "Other", value: "Other", color: "#FFC107" },
];

type RouteParam = string | string[] | undefined;

export default function AddItemScreen() {
  const router = useRouter();
  const {
    listId: routeListId,
    title: routeTitle,
    itemCount: routeItemCount,
  } = useLocalSearchParams<{
    listId?: RouteParam;
    title?: RouteParam;
    itemCount?: RouteParam;
  }>();
  const listId = Array.isArray(routeListId) ? routeListId[0] : routeListId;
  const listTitle =
    (Array.isArray(routeTitle) ? routeTitle[0] : routeTitle) || "Shopping list";
  const itemCountValue = Number.parseInt(
    (Array.isArray(routeItemCount) ? routeItemCount[0] : routeItemCount) || "",
    10,
  );
  const itemCount = Number.isFinite(itemCountValue) ? itemCountValue : 0;

  const { colors } = useTheme();
  const { addItem } = useShoppingItems();

  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [category, setCategory] = useState("");
  const [categoryDropdownVisible, setCategoryDropdownVisible] = useState(false);
  const [unitPrice, setUnitPrice] = useState("");
  const [error, setError] = useState("");

  const selectedCategory = ITEM_CATEGORIES.find(
    (item) => item.value === category,
  );

  const quantityText = quantity.trim().replace(",", ".");
  const quantityValue = Number(quantityText);
  const validQuantity =
    /^\d+(\.\d{1,3})?$/.test(quantityText) &&
    Number.isFinite(quantityValue) &&
    quantityValue > 0;

  const priceText = unitPrice.trim().replace(",", ".");
  const unitPriceCents = Math.round(Number(priceText) * 100);
  const validUnitPrice =
    /^\d+(\.\d{1,2})?$/.test(priceText) &&
    Number.isSafeInteger(unitPriceCents) &&
    unitPriceCents >= 0;

  const subtotalCents =
    validQuantity && validUnitPrice
      ? Math.round(quantityValue * unitPriceCents)
      : null;
  const validSubtotal =
    subtotalCents !== null && Number.isSafeInteger(subtotalCents);

  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/item-test");
    }
  };

  const handleSave = () => {
    setError("");

    if (!listId?.trim()) {
      setError("No shopping list selected.");
      return;
    }

    if (!name.trim()) {
      setError("Please enter an item name.");
      return;
    }

    if (!validQuantity) {
      setError(
        "Enter a quantity greater than 0 with up to three decimal places.",
      );
      return;
    }

    if (!category) {
      setError("Please select a category.");
      return;
    }

    if (!category.trim()) {
      setError("Please enter a category.");
      return;
    }

    if (!validUnitPrice) {
      setError(
        "Enter a non-negative unit price with up to two decimal places.",
      );
      return;
    }

    if (!validSubtotal || subtotalCents === null) {
      setError(
        "The subtotal is too large. Please check the price and quantity.",
      );
      return;
    }

    const catalogImage = ITEMS_CATALOG.find(
      (item) => item.name.toLowerCase() === name.trim().toLowerCase(),
    )?.image;

    addItem({
      listId,
      name: name.trim(),
      quantity: quantityValue,
      category: category.trim(),
      unitPrice: unitPriceCents / 100,
      estimatedPrice: subtotalCents / 100,
      ...(catalogImage !== undefined ? { image: catalogImage } : {}),
    });

    goBack();
  };

  const inputColors = {
    color: colors.text,
    backgroundColor: colors.card,
    borderColor: colors.border,
  };

  return (
    <SafeAreaView
      edges={["bottom", "left", "right"]}
      style={[
        sharedStyles.itemFormContainer,
        { backgroundColor: colors.background },
      ]}
    >
      <Stack.Screen
        options={{
          title: "Add Item",
          headerShown: true,
          headerTransparent: false,
          headerStyle: { backgroundColor: colors.background },
          headerTintColor: colors.text,
        }}
      />

      <KeyboardAvoidingView
        style={sharedStyles.itemFormContainer}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={sharedStyles.itemFormContent}
          keyboardShouldPersistTaps="handled"
        >
          <View
            style={[
              styles.listCard,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <Text style={styles.listIcon}>🛒</Text>
            <View>
              <Text style={[styles.listTitle, { color: colors.text }]}>
                {listTitle}
              </Text>
              <Text style={[styles.itemCount, { color: colors.mutedText }]}>
                {itemCount} {itemCount === 1 ? "item" : "items"}
              </Text>
            </View>
          </View>

          <Text style={[sharedStyles.formLabel, { color: colors.text }]}>
            Item name
          </Text>
          <TextInput
            accessibilityLabel="Item name"
            style={[sharedStyles.itemFormInput, inputColors]}
            value={name}
            onChangeText={setName}
            placeholder="e.g. Apples"
            placeholderTextColor={colors.mutedText}
            maxLength={100}
          />

          <Text style={[sharedStyles.formLabel, { color: colors.text }]}>
            Quantity
          </Text>
          <TextInput
            accessibilityLabel="Quantity"
            style={[sharedStyles.itemFormInput, inputColors]}
            value={quantity}
            onChangeText={setQuantity}
            keyboardType="decimal-pad"
            placeholder="1"
            placeholderTextColor={colors.mutedText}
          />

          <Text style={[sharedStyles.formLabel, { color: colors.text }]}>
            Category
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Select category"
            accessibilityState={{ expanded: categoryDropdownVisible }}
            onPress={() =>
              setCategoryDropdownVisible((visible) => !visible)
            }
            style={({ pressed }) => [
              sharedStyles.categoryPicker,
              inputColors,
              { opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <View style={sharedStyles.categorySelected}>
              {selectedCategory ? (
                <View
                  style={[
                    sharedStyles.categoryDot,
                    { backgroundColor: selectedCategory.color },
                  ]}
                />
              ) : null}
              <Text
                style={[
                  sharedStyles.categoryPickerText,
                  {
                    color: selectedCategory
                      ? selectedCategory.color
                      : colors.mutedText,
                  },
                ]}
              >
                {selectedCategory
                  ? selectedCategory.label
                  : "Select a category"}
              </Text>
            </View>
            <Text style={[sharedStyles.dropdownArrow, { color: colors.text }]}>
              {categoryDropdownVisible ? "▲" : "▼"}
            </Text>
          </Pressable>

          {categoryDropdownVisible ? (
            <View
              style={[
                sharedStyles.categoryDropdown,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                },
              ]}
            >
              {ITEM_CATEGORIES.map((item) => (
                <Pressable
                  key={item.value}
                  accessibilityRole="button"
                  accessibilityLabel={item.label}
                  onPress={() => {
                    setCategory(item.value);
                    setCategoryDropdownVisible(false);
                    setError("");
                  }}
                  style={({ pressed }) => [
                    sharedStyles.categoryOption,
                    {
                      backgroundColor: pressed
                        ? colors.background
                        : "transparent",
                    },
                  ]}
                >
                  <View
                    style={[
                      sharedStyles.categoryDot,
                      { backgroundColor: item.color },
                    ]}
                  />
                  <Text
                    style={[
                      sharedStyles.categoryOptionText,
                      { color: colors.text },
                    ]}
                  >
                    {item.label}
                  </Text>
                  {category === item.value ? (
                    <Text
                      style={[sharedStyles.checkMark, { color: item.color }]}
                    >
                      ✓
                    </Text>
                  ) : null}
                </Pressable>
              ))}
            </View>
          ) : null}

          <Text style={[sharedStyles.formLabel, { color: colors.text }]}>
            Unit price (€)
          </Text>
          <TextInput
            accessibilityLabel="Unit price in euros"
            style={[sharedStyles.itemFormInput, inputColors]}
            value={unitPrice}
            onChangeText={setUnitPrice}
            keyboardType="decimal-pad"
            placeholder="e.g. 1.50"
            placeholderTextColor={colors.mutedText}
          />

          <Text style={[sharedStyles.formLabel, { color: colors.text }]}>
            Estimated subtotal
          </Text>
          <Text style={[sharedStyles.itemSubtotal, { color: colors.primary }]}>
            {validSubtotal && subtotalCents !== null
              ? `€${(subtotalCents / 100).toFixed(2)}`
              : "—"}
          </Text>
          <Text style={[sharedStyles.itemFormHint, { color: colors.mutedText }]}>
            Unit price × quantity. Calculated automatically.
          </Text>

          {error ? (
            <Text
              accessibilityRole="alert"
              style={[sharedStyles.itemFormError, { color: colors.danger }]}
            >
              {error}
            </Text>
          ) : null}

          <View style={styles.buttons}>
            <Pressable
              accessibilityRole="button"
              onPress={handleSave}
              style={({ pressed }) => [
                sharedStyles.itemFormButton,
                {
                  backgroundColor: colors.primary,
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
            >
              <Text
                style={[sharedStyles.buttonText, { color: colors.onPrimary }]}
              >
                Add Item
              </Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={goBack}
              style={({ pressed }) => [
                sharedStyles.itemFormButton,
                {
                  borderWidth: 1,
                  borderColor: colors.border,
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
            >
              <Text style={[sharedStyles.buttonText, { color: colors.text }]}>
                Cancel
              </Text>
            </Pressable>
          </View>

          <ProductCatalogPicker listId={listId} onAdded={goBack} />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  listCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    marginBottom: 20,
    borderWidth: 1,
    borderRadius: 14,
  },
  listIcon: {
    fontSize: 32,
    marginRight: 14,
  },
  listTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  itemCount: {
    marginTop: 4,
    fontSize: 14,
  },
  buttons: {
    gap: 12,
    marginTop: 8,
  },
});

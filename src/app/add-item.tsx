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

import { useShoppingItems } from "../context/shoppingItemsContext";
import { useTheme } from "../context/themeContext";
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

export default function AddItemScreen() {
  const router = useRouter();
  const { listId } = useLocalSearchParams<{ listId?: string }>();
  const { colors } = useTheme();
  const { addItem } = useShoppingItems();

  // Declare state before using it.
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

    addItem({
      listId,
      name: name.trim(),
      quantity: quantityValue,
      category: category.trim(),
      unitPrice: unitPriceCents / 100,
      estimatedPrice: subtotalCents / 100,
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
      style={[sharedStyles.itemFormContainer, { backgroundColor: colors.background }]}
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
          <Text style={[sharedStyles.formLabel, { color: colors.text }]}>Item name</Text>
          <TextInput
            accessibilityLabel="Item name"
            style={[sharedStyles.itemFormInput, inputColors]}
            value={name}
            onChangeText={setName}
            placeholder="e.g. Apples"
            placeholderTextColor={colors.mutedText}
            maxLength={100}
          />

          <Text style={[sharedStyles.formLabel, { color: colors.text }]}>Quantity</Text>
          <TextInput
            accessibilityLabel="Quantity"
            style={[sharedStyles.itemFormInput, inputColors]}
            value={quantity}
            onChangeText={setQuantity}
            keyboardType="decimal-pad"
            placeholder="1"
            placeholderTextColor={colors.mutedText}
          />

          {/* Category dropdown */}
          <Text style={[styles.label, { color: colors.text }]}>Category</Text>

          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Select category"
            accessibilityState={{
              expanded: categoryDropdownVisible,
            }}
            onPress={() => setCategoryDropdownVisible(!categoryDropdownVisible)}
            style={({ pressed }) => [
              styles.categoryPicker,
              inputColors,
              { opacity: pressed ? 0.7 : 1 },
            ]}
          >
            <View style={styles.categorySelected}>
              {selectedCategory && (
                <View
                  style={[
                    styles.categoryDot,
                    { backgroundColor: selectedCategory.color },
                  ]}
                />
              )}

              <Text
                style={[
                  styles.categoryPickerText,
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

            <Text style={[styles.dropdownArrow, { color: colors.text }]}>
              {categoryDropdownVisible ? "▲" : "▼"}
            </Text>
          </Pressable>

          {categoryDropdownVisible && (
            <View
              style={[
                styles.categoryDropdown,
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
                    styles.categoryOption,
                    {
                      backgroundColor: pressed
                        ? colors.background
                        : "transparent",
                    },
                  ]}
                >
                  <View
                    style={[
                      styles.categoryDot,
                      { backgroundColor: item.color },
                    ]}
                  />

                  <Text
                    style={[styles.categoryOptionText, { color: colors.text }]}
                  >
                    {item.label}
                  </Text>

                  {category === item.value && (
                    <Text style={[styles.checkMark, { color: item.color }]}>
                      ✓
                    </Text>
                  )}
                </Pressable>
              ))}
            </View>
          )}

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

          {error !== "" && (
            <Text
              accessibilityRole="alert"
              style={[sharedStyles.itemFormError, { color: colors.danger }]}
            >
              {error}
            </Text>
          )}

          <View style={styles.buttons}>
            <Pressable
              accessibilityRole="button"
              onPress={handleSave}
              style={({ pressed }) => [
                styles.button,
                {
                  backgroundColor: colors.primary,
                  opacity: pressed ? 0.7 : 1,
                },
              ]}
            >
              <Text style={[sharedStyles.buttonText, { color: colors.onPrimary }]}>
                Add Item
              </Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              onPress={goBack}
              style={({ pressed }) => [
                styles.button,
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
        </ScrollView>
      </KeyboardAvoidingView>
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
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 18,
  },

  categoryPicker: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  categorySelected: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  categoryPickerText: {
    fontSize: 16,
    fontWeight: "500",
  },
  dropdownArrow: {
    fontSize: 12,
  },
  categoryDropdown: {
    borderWidth: 1,
    borderRadius: 10,
    marginTop: -10,
    marginBottom: 18,
    overflow: "hidden",
  },
  categoryOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 10,
  },
  categoryDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  categoryOptionText: {
    fontSize: 15,
    flex: 1,
  },
  checkMark: {
    fontSize: 18,
    fontWeight: "bold",
  },

  hint: {
    fontSize: 13,
    marginBottom: 16,
  },
  error: {
    fontSize: 14,
    marginBottom: 16,
  },
  buttons: {
    gap: 12,
    marginTop: 8,
  },
  button: {
    alignItems: "center",
    padding: 16,
    borderRadius: 10,
  },
});

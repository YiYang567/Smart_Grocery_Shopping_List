import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { ITEM_CATEGORIES } from "@/constants/itemCategories";
import { useShoppingItems } from "../context/shoppingItemsContext";
import { useTheme } from "../context/themeContext";
import type { ShoppingItemData } from "../types/shoppingItem";
import { sharedStyles } from "../styles/sharedStyles";

export default function EditItemScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { items } = useShoppingItems();
  const { colors } = useTheme();
  const router = useRouter();

  const item = items.find((entry) => entry.id === id);

  if (!item) {
    return (
      <SafeAreaView
        style={[sharedStyles.itemFormContainer, { backgroundColor: colors.background }]}
        edges={["bottom", "left", "right"]}
      >
        <Stack.Screen options={{ title: "Edit Item", headerShown: true }} />

        <View style={sharedStyles.itemFormContent}>
          <Text style={{ color: colors.text }}>
            Item not found. It may have been deleted, or the app was refreshed.
          </Text>

          <Pressable
            accessibilityRole="button"
            onPress={() => {
              if (router.canGoBack()) {
                router.back();
              } else {
                router.replace("/item-test");
              }
            }}
            style={[
              sharedStyles.itemFormButton,
              styles.button,
              { backgroundColor: colors.primary },
            ]}
          >
            <Text style={[sharedStyles.buttonText, { color: colors.onPrimary }]}>
              Go back
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return <EditItemForm key={item.id} item={item} />;
}

function EditItemForm({ item }: { item: ShoppingItemData }) {
  const router = useRouter();
  const { colors } = useTheme();
  const { updateItem, deleteItem } = useShoppingItems();

  const [name, setName] = useState(item.name);
  const [quantity, setQuantity] = useState(String(item.quantity));

  const [category, setCategory] = useState(item.category);
  const [categoryDropdownVisible, setCategoryDropdownVisible] = useState(false);
  const [unitPrice, setUnitPrice] = useState(item.unitPrice.toFixed(2));
  const [error, setError] = useState("");

  const selectedCategory = ITEM_CATEGORIES.find(
    (entry) => entry.value === category,
  );

  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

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
  const handleConfirmDelete = () => {
    setShowDeleteConfirm(false);
    deleteItem(item.id);
    goBack();
  };

  const handleSave = () => {
    setError("");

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

    updateItem(item.id, {
      listId: item.listId,
      name: name.trim(),
      quantity: quantityValue,
      category: category.trim(),
      unitPrice: unitPriceCents / 100,
      estimatedPrice: subtotalCents / 100,
    });

    goBack();
  };

  const fields = [
    {
      label: "Item name",
      value: name,
      onChangeText: setName,
      maxLength: 100,
      keyboardType: "default" as const,
    },
    {
      label: "Quantity",
      value: quantity,
      onChangeText: setQuantity,
      keyboardType: "decimal-pad" as const,
    },
    {
      label: "Category",
      value: category,
      onChangeText: setCategory,
      maxLength: 50,
      keyboardType: "default" as const,
    },
    {
      label: "Unit price (€)",
      value: unitPrice,
      onChangeText: setUnitPrice,
      keyboardType: "decimal-pad" as const,
    },
  ];

  return (
    <SafeAreaView
      edges={["bottom", "left", "right"]}
      style={[sharedStyles.itemFormContainer, { backgroundColor: colors.background }]}
    >
      <Stack.Screen
        options={{
          title: "Edit Item",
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
          {fields.map((field) => (
            <View key={field.label}>
              <Text style={[sharedStyles.formLabel, { color: colors.text }]}>
                {field.label}
              </Text>

              {field.label === "Category" ? (
                <>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Select category"
                    accessibilityState={{
                      expanded: categoryDropdownVisible,
                    }}
                    onPress={() =>
                      setCategoryDropdownVisible(!categoryDropdownVisible)
                    }
                    style={[
                      styles.categoryPicker,
                      {
                        backgroundColor: colors.card,
                        borderColor: colors.border,
                      },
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

                    <Text
                      style={[styles.dropdownArrow, { color: colors.text }]}
                    >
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
                      {ITEM_CATEGORIES.map((entry) => (
                        <Pressable
                          key={entry.value}
                          accessibilityRole="button"
                          accessibilityLabel={entry.label}
                          onPress={() => {
                            setCategory(entry.value);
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
                              { backgroundColor: entry.color },
                            ]}
                          />

                          <Text
                            style={[
                              styles.categoryOptionText,
                              { color: colors.text },
                            ]}
                          >
                            {entry.label}
                          </Text>

                          {category === entry.value && (
                            <Text
                              style={[styles.checkMark, { color: entry.color }]}
                            >
                              ✓
                            </Text>
                          )}
                        </Pressable>
                      ))}
                    </View>
                  )}
                </>
              ) : (
                <TextInput
                  accessibilityLabel={field.label}
                  value={field.value}
                  onChangeText={field.onChangeText}
                  keyboardType={field.keyboardType}
                  maxLength={field.maxLength}
                  style={[
                    styles.input,
                    {
                      color: colors.text,
                      backgroundColor: colors.card,
                      borderColor: colors.border,
                    },
                  ]}
                />
              )}
            </View>
          ))}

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

          <Pressable
            accessibilityRole="button"
            onPress={handleSave}
            style={[
              sharedStyles.itemFormButton,
              styles.button,
              { backgroundColor: colors.primary },
            ]}
          >
            <Text style={[sharedStyles.buttonText, { color: colors.onPrimary }]}>
              Save Changes
            </Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            onPress={goBack}
            style={[
              sharedStyles.itemFormButton,
              styles.button,
              { borderWidth: 1, borderColor: colors.border },
            ]}
          >
            <Text style={[sharedStyles.buttonText, { color: colors.text }]}>
              Cancel
            </Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => setShowDeleteConfirm(true)}
            style={[
              sharedStyles.itemFormButton,
              styles.button,
              {
                borderWidth: 1,
                borderColor: colors.danger,
                marginTop: 28,
              },
            ]}
          >
            <Text style={[sharedStyles.buttonText, { color: colors.danger }]}>
              Delete Item
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
      <Modal
        visible={showDeleteConfirm}
        transparent
        animationType="fade"
        onRequestClose={() => setShowDeleteConfirm(false)}
      >
        <View style={styles.modalOverlay}>
          <View
            accessibilityViewIsModal
            style={[
              styles.modalCard,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
              },
            ]}
          >
            <Text style={[styles.modalTitle, { color: colors.text }]}>
              Delete item?
            </Text>

            <Text style={[styles.modalMessage, { color: colors.mutedText }]}>
              Delete "{item.name}"? This cannot be undone.
            </Text>

            <Pressable
              accessibilityRole="button"
              onPress={handleConfirmDelete}
              style={[
                sharedStyles.itemFormButton,
                styles.button,
                { backgroundColor: colors.danger },
              ]}
            >
              <Text style={[sharedStyles.buttonText, { color: "#FFFFFF" }]}>
                Delete
              </Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              onPress={() => setShowDeleteConfirm(false)}
              style={[
                sharedStyles.itemFormButton,
                styles.button,
                {
                  borderWidth: 1,
                  borderColor: colors.border,
                },
              ]}
            >
              <Text style={[sharedStyles.buttonText, { color: colors.text }]}>
                Keep Item
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>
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

  subtotal: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
  hint: {
    fontSize: 13,
    marginBottom: 16,
  },
  error: {
    fontSize: 14,
    marginBottom: 16,
  },
  button: {
    marginTop: 12,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  modalCard: {
    width: "100%",
    maxWidth: 400,
    padding: 24,
    borderRadius: 16,
    borderWidth: 1,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 12,
  },
  modalMessage: {
    fontSize: 16,
    lineHeight: 24,
  },
});

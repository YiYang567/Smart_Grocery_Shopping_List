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

import { useShoppingItems } from "../context/shoppingItemsContext";
import { useTheme } from "../context/themeContext";
import type { ShoppingItemData } from "../types/shoppingItem";

export default function EditItemScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { items } = useShoppingItems();
  const { colors } = useTheme();
  const router = useRouter();

  const item = items.find((entry) => entry.id === id);

  if (!item) {
    return (
      <SafeAreaView
        style={[styles.container, { backgroundColor: colors.background }]}
        edges={["bottom", "left", "right"]}
      >
        <Stack.Screen options={{ title: "Edit Item", headerShown: true }} />

        <View style={styles.content}>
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
            style={[styles.button, { backgroundColor: colors.primary }]}
          >
            <Text style={[styles.buttonText, { color: colors.onPrimary }]}>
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
  const [unitPrice, setUnitPrice] = useState(item.unitPrice.toFixed(2));
  const [error, setError] = useState("");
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
      style={[styles.container, { backgroundColor: colors.background }]}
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
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          {fields.map((field) => (
            <View key={field.label}>
              <Text style={[styles.label, { color: colors.text }]}>
                {field.label}
              </Text>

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
            </View>
          ))}

          <Text style={[styles.label, { color: colors.text }]}>
            Estimated subtotal
          </Text>

          <Text style={[styles.subtotal, { color: colors.primary }]}>
            {validSubtotal && subtotalCents !== null
              ? `€${(subtotalCents / 100).toFixed(2)}`
              : "—"}
          </Text>

          <Text style={[styles.hint, { color: colors.mutedText }]}>
            Unit price × quantity. Calculated automatically.
          </Text>

          {error !== "" && (
            <Text
              accessibilityRole="alert"
              style={[styles.error, { color: colors.danger }]}
            >
              {error}
            </Text>
          )}

          <Pressable
            accessibilityRole="button"
            onPress={handleSave}
            style={[styles.button, { backgroundColor: colors.primary }]}
          >
            <Text style={[styles.buttonText, { color: colors.onPrimary }]}>
              Save Changes
            </Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            onPress={goBack}
            style={[
              styles.button,
              { borderWidth: 1, borderColor: colors.border },
            ]}
          >
            <Text style={[styles.buttonText, { color: colors.text }]}>
              Cancel
            </Text>
          </Pressable>
          <Pressable
            accessibilityRole="button"
            onPress={() => setShowDeleteConfirm(true)}
            style={[
              styles.button,
              {
                borderWidth: 1,
                borderColor: colors.danger,
                marginTop: 28,
              },
            ]}
          >
            <Text style={[styles.buttonText, { color: colors.danger }]}>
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
              style={[styles.button, { backgroundColor: colors.danger }]}
            >
              <Text style={[styles.buttonText, { color: "#FFFFFF" }]}>
                Delete
              </Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              onPress={() => setShowDeleteConfirm(false)}
              style={[
                styles.button,
                {
                  borderWidth: 1,
                  borderColor: colors.border,
                },
              ]}
            >
              <Text style={[styles.buttonText, { color: colors.text }]}>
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
    alignItems: "center",
    padding: 16,
    borderRadius: 10,
    marginTop: 12,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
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

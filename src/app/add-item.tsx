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

export default function AddItemScreen() {
  const router = useRouter();
  const { listId } = useLocalSearchParams<{ listId?: string }>();
  const { colors } = useTheme();
  const { addItem } = useShoppingItems();

  // Declare state before using it.
  const [name, setName] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [category, setCategory] = useState("");
  const [unitPrice, setUnitPrice] = useState("");
  const [error, setError] = useState("");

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
      style={[styles.container, { backgroundColor: colors.background }]}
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
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={[styles.label, { color: colors.text }]}>Item name</Text>
          <TextInput
            accessibilityLabel="Item name"
            style={[styles.input, inputColors]}
            value={name}
            onChangeText={setName}
            placeholder="e.g. Apples"
            placeholderTextColor={colors.mutedText}
            maxLength={100}
          />

          <Text style={[styles.label, { color: colors.text }]}>Quantity</Text>
          <TextInput
            accessibilityLabel="Quantity"
            style={[styles.input, inputColors]}
            value={quantity}
            onChangeText={setQuantity}
            keyboardType="decimal-pad"
            placeholder="1"
            placeholderTextColor={colors.mutedText}
          />

          <Text style={[styles.label, { color: colors.text }]}>Category</Text>
          <TextInput
            accessibilityLabel="Category"
            style={[styles.input, inputColors]}
            value={category}
            onChangeText={setCategory}
            placeholder="e.g. Fruit"
            placeholderTextColor={colors.mutedText}
            maxLength={50}
          />

          <Text style={[styles.label, { color: colors.text }]}>
            Unit price (€)
          </Text>

          <TextInput
            accessibilityLabel="Unit price in euros"
            style={[styles.input, inputColors]}
            value={unitPrice}
            onChangeText={setUnitPrice}
            keyboardType="decimal-pad"
            placeholder="e.g. 1.50"
            placeholderTextColor={colors.mutedText}
          />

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
              <Text style={[styles.buttonText, { color: colors.onPrimary }]}>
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
              <Text style={[styles.buttonText, { color: colors.text }]}>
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
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
  },
  subtotal: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
});

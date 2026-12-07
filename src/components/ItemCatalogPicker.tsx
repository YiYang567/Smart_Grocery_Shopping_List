import { useMemo, useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import { useShoppingItems } from "../context/shoppingItemsContext";
import { useTheme } from "../context/themeContext";
import { ITEMS_CATALOG, type ItemsCatalogItem } from "../data/items";
import { catalogStyles } from "../styles/CatalogStyles";
import ItemImagePicker from "./ItemImagePicker";

type ItemCatalogPickerProps = {
  listId?: string;
  onAdded?: () => void;
};

export default function ItemCatalogPicker({
  listId,
  onAdded,
}: ItemCatalogPickerProps) {
  const { colors } = useTheme();
  const { addItem } = useShoppingItems();
  const [search, setSearch] = useState("");
  const [selectedQuantities, setSelectedQuantities] = useState<
    Record<string, number>
  >({});
  const [error, setError] = useState("");
  const [customImages, setCustomImages] = useState<Record<string, string>>({});

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return ITEMS_CATALOG.filter((product) =>
      product.name.toLowerCase().includes(normalizedSearch),
    );
  }, [search]);

  const selectedCount = Object.values(selectedQuantities).reduce(
    (total, quantity) => total + quantity,
    0,
  );

  const changeQuantity = (productId: string, change: number) => {
    setError("");
    setSelectedQuantities((current) => {
      const next = { ...current };
      const nextQuantity = (current[productId] ?? 0) + change;

      if (nextQuantity > 0) {
        next[productId] = nextQuantity;
      } else {
        delete next[productId];
      }

      return next;
    });
  };

  const handleAddSelected = () => {
    setError("");

    if (!listId?.trim()) {
      setError("No shopping list selected.");
      return;
    }

    const selectedProducts = ITEMS_CATALOG.filter(
      (product) => (selectedQuantities[product.id] ?? 0) > 0,
    );
    if (selectedProducts.length === 0) {
      setError("Select at least one product.");
      return;
    }

    selectedProducts.forEach((product) => {
      const quantity = selectedQuantities[product.id];
      addItem({
        listId: listId.trim(),
        name: product.name,
        quantity,
        category: product.category,
        unitPrice: product.unitPrice,
        estimatedPrice:
          Math.round(product.unitPrice * quantity * 100) / 100,
        image: customImages[product.id]
          ? { uri: customImages[product.id] }
          : product.image,
      });
    });

    onAdded?.();
  };

  const renderProduct = (product: ItemsCatalogItem) => {
    const quantity = selectedQuantities[product.id] ?? 0;
    const imageSource = customImages[product.id]
      ? { uri: customImages[product.id] }
      : product.image;

    return (
      <View
        key={product.id}
        style={[
          catalogStyles.productCard,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <ItemImagePicker
          title={product.name}
          image={imageSource}
          onImageSelected={(imageUri) =>
            setCustomImages((current) => ({
              ...current,
              [product.id]: imageUri,
            }))
          }
        />
        <View style={catalogStyles.productDetails}>
          <Text style={[catalogStyles.productName, { color: colors.text }]}>
            {product.name}
          </Text>
          <Text
            style={[catalogStyles.productPrice, { color: colors.mutedText }]}
          >
            €{product.unitPrice.toFixed(2)}
          </Text>
        </View>

        {quantity === 0 ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={`Add ${product.name}`}
            onPress={() => changeQuantity(product.id, 1)}
            style={[
              styles.addProductButton,
              { backgroundColor: colors.primary },
            ]}
          >
            <Text style={[styles.quantityLabel, { color: colors.onPrimary }]}>
              +
            </Text>
          </Pressable>
        ) : (
          <View style={styles.quantityControls}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Remove one ${product.name}`}
              onPress={() => changeQuantity(product.id, -1)}
              style={[
                styles.quantityButton,
                { borderColor: colors.border },
              ]}
            >
              <Text style={[styles.quantityLabel, { color: colors.text }]}>
                -
              </Text>
            </Pressable>
            <Text style={[styles.quantityValue, { color: colors.text }]}>
              {quantity}
            </Text>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Add one ${product.name}`}
              onPress={() => changeQuantity(product.id, 1)}
              style={[
                styles.quantityButton,
                {
                  backgroundColor: colors.primary,
                  borderColor: colors.primary,
                },
              ]}
            >
              <Text style={[styles.quantityLabel, { color: colors.onPrimary }]}>
                +
              </Text>
            </Pressable>
          </View>
        )}
      </View>
    );
  };

  return (
    <View style={[styles.section, { borderTopColor: colors.border }]}>
      <Text style={[styles.title, { color: colors.text }]}>
        Select products by picture
      </Text>
      <Text style={[styles.subtitle, { color: colors.mutedText }]}>
        Choose products to add several items to this list.
      </Text>
      <TextInput
        accessibilityLabel="Search catalog products"
        onChangeText={(value) => {
          setSearch(value);
          setError("");
        }}
        placeholder="Search products..."
        placeholderTextColor={colors.mutedText}
        returnKeyType="search"
        style={[
          catalogStyles.searchInput,
          styles.searchInput,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
            color: colors.text,
          },
        ]}
        value={search}
      />

      {filteredProducts.length > 0 ? (
        filteredProducts.map(renderProduct)
      ) : (
        <Text style={[catalogStyles.emptyMessage, { color: colors.mutedText }]}>
          No products match your search.
        </Text>
      )}

      {error ? (
        <Text accessibilityRole="alert" style={{ color: colors.danger }}>
          {error}
        </Text>
      ) : null}

      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled: selectedCount === 0 }}
        disabled={selectedCount === 0}
        onPress={handleAddSelected}
        style={({ pressed }) => [
          styles.addSelectedButton,
          {
            backgroundColor: colors.primary,
            opacity: selectedCount === 0 ? 0.5 : pressed ? 0.7 : 1,
          },
        ]}
      >
        <Text style={[styles.addSelectedLabel, { color: colors.onPrimary }]}>
          Add to List{selectedCount > 0 ? ` (${selectedCount})` : ""}
        </Text>
      </Pressable>

    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginTop: 28,
    paddingTop: 20,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 14,
  },
  searchInput: {
    minHeight: 48,
    borderRadius: 24,
  },
  addProductButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  quantityControls: {
    flexDirection: "row",
    alignItems: "center",
    gap: 7,
  },
  quantityButton: {
    width: 34,
    height: 34,
    borderWidth: 1,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
  },
  quantityLabel: {
    fontSize: 20,
    fontWeight: "600",
  },
  quantityValue: {
    minWidth: 18,
    textAlign: "center",
    fontWeight: "600",
  },
  addSelectedButton: {
    minHeight: 54,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
  },
  addSelectedLabel: {
    fontSize: 16,
    fontWeight: "600",
  },
});

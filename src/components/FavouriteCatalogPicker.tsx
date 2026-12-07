import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import AppImage from "./AppImage";
import { useFavourites } from "../context/favouritesContext";
import { useTheme } from "../context/themeContext";
import { ITEMS_CATALOG, type ItemsCatalogItem } from "../data/items";

type FavouriteCatalogPickerProps = {
  onAdded?: () => void;
};

export default function FavouriteCatalogPicker({
  onAdded,
}: FavouriteCatalogPickerProps) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const { favourites, loadError, addFavourite, updateFavourite } =
    useFavourites();
  const [search, setSearch] = useState("");
  const [pendingProductId, setPendingProductId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return ITEMS_CATALOG.filter((product) =>
      product.name.toLowerCase().includes(normalizedSearch),
    );
  }, [search]);

  const addProductToFavourites = async (product: ItemsCatalogItem) => {
    setActionError(null);
    setPendingProductId(product.id);

    try {
      const existingFavourite = favourites.find(
        (favourite) =>
          favourite.image === product.id ||
          (favourite.name.trim().toLowerCase() ===
            product.name.toLowerCase() &&
            favourite.category === product.category),
      );

      if (existingFavourite) {
        if (existingFavourite.image !== product.id) {
          await updateFavourite(existingFavourite.id, { image: product.id });
        }
      } else {
        await addFavourite({
          listId: "",
          name: product.name,
          category: product.category,
          quantity: 1,
          unitprice: product.unitPrice,
          price: product.unitPrice,
          image: product.id,
          isPurchased: false,
        });
      }
      setPendingProductId(null);
      onAdded?.();
    } catch (error) {
      setActionError(
        error instanceof Error ? error.message : t("favourites.error"),
      );
      setPendingProductId(null);
    }
  };

  const renderProduct = (product: ItemsCatalogItem) => {
    const existingFavourite = favourites.find(
      (favourite) =>
        favourite.image === product.id ||
        (favourite.name.trim().toLowerCase() === product.name.toLowerCase() &&
          favourite.category === product.category),
    );
    const alreadyAdded = existingFavourite?.image === product.id;
    const isPending = pendingProductId === product.id;
    const isSaving = pendingProductId !== null;

    return (
      <View
        key={product.id}
        style={[
          styles.productCard,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <AppImage
          source={product.image}
          width={56}
          height={56}
          borderRadius={10}
        />
        <View style={styles.productDetails}>
          <Text style={[styles.productName, { color: colors.text }]}>
            {product.name}
          </Text>
          <Text style={[styles.productPrice, { color: colors.mutedText }]}>
            €{product.unitPrice.toFixed(2)}
          </Text>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${alreadyAdded ? t("favourites.catalogAdded") : t("favourites.catalogAdd")} ${product.name}`}
          accessibilityState={{
            disabled: alreadyAdded || isSaving || Boolean(loadError),
          }}
          disabled={alreadyAdded || isSaving || Boolean(loadError)}
          onPress={() => void addProductToFavourites(product)}
          style={({ pressed }) => [
            styles.addButton,
            alreadyAdded && styles.addedHeartButton,
            {
              backgroundColor: alreadyAdded ? "transparent" : colors.primary,
              borderColor: alreadyAdded ? "transparent" : colors.primary,
              opacity: isSaving ? 0.6 : pressed ? 0.75 : 1,
            },
          ]}
        >
          <Text
            style={[
              styles.addButtonText,
              alreadyAdded && styles.addedHeartText,
              { color: colors.onPrimary },
            ]}
          >
            {isPending
              ? "…"
              : alreadyAdded
                ? "♥"
                : "+"}
          </Text>
        </Pressable>
      </View>
    );
  };

  return (
    <View style={[styles.section, { borderTopColor: colors.border }]}>
      <Text style={[styles.title, { color: colors.text }]}>
        {t("favourites.catalogTitle")}
      </Text>
      <Text style={[styles.subtitle, { color: colors.mutedText }]}>
        {t("favourites.catalogSubtitle")}
      </Text>
      <TextInput
        accessibilityLabel={t("favourites.catalogSearch")}
        onChangeText={(value) => {
          setSearch(value);
          setActionError(null);
        }}
        placeholder={t("favourites.catalogSearch")}
        placeholderTextColor={colors.mutedText}
        returnKeyType="search"
        style={[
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
        <Text style={[styles.emptyMessage, { color: colors.mutedText }]}>
          {t("favourites.catalogEmpty")}
        </Text>
      )}

      {loadError || actionError ? (
        <Text accessibilityRole="alert" style={{ color: colors.danger }}>
          {loadError || actionError}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    marginBottom: 20,
    paddingTop: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 14,
    marginBottom: 14,
  },
  searchInput: {
    minHeight: 46,
    borderWidth: 1,
    borderRadius: 23,
    paddingHorizontal: 16,
    marginBottom: 12,
    fontSize: 16,
  },
  productCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderRadius: 12,
  },
  productDetails: {
    flex: 1,
    marginHorizontal: 12,
  },
  productName: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 14,
  },
  addButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 20,
  },
  addedHeartButton: {
    width: 44,
    minWidth: 44,
    height: 44,
    minHeight: 44,
    paddingHorizontal: 0,
    borderWidth: 0,
    borderRadius: 22,
  },
  addButtonText: {
    fontSize: 20,
    fontWeight: "600",
  },
  addedHeartText: {
    fontSize: 24,
    lineHeight: 28,
  },
  emptyMessage: {
    paddingVertical: 16,
    textAlign: "center",
  },
});

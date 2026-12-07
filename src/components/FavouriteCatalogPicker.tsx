import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

import ItemImagePicker from "./ItemImagePicker";
import { useFavourites } from "../context/favouritesContext";
import { useTheme } from "../context/themeContext";
import { ITEMS_CATALOG, type ItemsCatalogItem } from "../data/items";
import { catalogStyles } from "../styles/CatalogStyles";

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
  const [customImages, setCustomImages] = useState<Record<string, string>>({});

  const filteredProducts = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return ITEMS_CATALOG.filter((product) =>
      product.name.toLowerCase().includes(normalizedSearch),
    );
  }, [search]);

  const findExistingFavourite = (product: ItemsCatalogItem) =>
    favourites.find(
      (favourite) =>
        favourite.image === product.id ||
        (favourite.name.trim().toLowerCase() ===
          product.name.toLowerCase() &&
          favourite.category === product.category),
    );

  const handleImageSelected = async (
    product: ItemsCatalogItem,
    imageUri: string,
  ) => {
    setActionError(null);
    const existingFavourite = findExistingFavourite(product);

    if (existingFavourite) {
      try {
        await updateFavourite(existingFavourite.id, { image: imageUri });
      } catch (error) {
        setActionError(
          error instanceof Error ? error.message : t("favourites.error"),
        );
        return;
      }
    }

    setCustomImages((current) => ({
      ...current,
      [product.id]: imageUri,
    }));
  };

  const addProductToFavourites = async (product: ItemsCatalogItem) => {
    setActionError(null);
    setPendingProductId(product.id);

    try {
      const existingFavourite = findExistingFavourite(product);
      const image = customImages[product.id] ?? product.id;

      if (existingFavourite) {
        if (existingFavourite.image !== image) {
          await updateFavourite(existingFavourite.id, { image });
        }
      } else {
        await addFavourite({
          listId: "",
          name: product.name,
          category: product.category,
          quantity: 1,
          unitprice: product.unitPrice,
          price: product.unitPrice,
          image,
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
    const existingFavourite = findExistingFavourite(product);
    const alreadyAdded = existingFavourite !== undefined;
    const isPending = pendingProductId === product.id;
    const isSaving = pendingProductId !== null;
    const imageUri =
      customImages[product.id] ??
      (existingFavourite?.image && existingFavourite.image !== product.id
        ? existingFavourite.image
        : undefined);
    const imageSource = imageUri ? { uri: imageUri } : product.image;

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
          onImageSelected={(image) =>
            void handleImageSelected(product, image)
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
    borderRadius: 23,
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
});

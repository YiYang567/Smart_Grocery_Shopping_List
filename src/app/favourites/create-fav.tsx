import { useEffect, useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import CustomButton from "../../components/CustomButton";
import FavouriteCatalogPicker from "../../components/FavouriteCatalogPicker";
import { useFavourites } from "../../context/favouritesContext";
import { useTheme } from "../../context/themeContext";
import type { Favourite } from "../../types/favourites";
import { ITEMS_CATALOG } from "../../data/items";
import { sharedStyles } from "../../styles/sharedStyles";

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

export default function CreateFavourite() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const favouriteId = typeof id === "string" ? id : undefined;
  const { t } = useTranslation();
  const { colors } = useTheme();
  const {
    favourites,
    isLoading,
    loadError,
    addFavourite,
    updateFavourite,
  } = useFavourites();
  const existingFavourite = favourites.find(
    (favourite) => favourite.id === favouriteId,
  );

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [categoryDropdownVisible, setCategoryDropdownVisible] = useState(false);
  const [quantity, setQuantity] = useState("1");
  const [price, setPrice] = useState("");
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const selectedCategory = ITEM_CATEGORIES.find(
    (item) => item.value === category,
  );

  useEffect(() => {
    if (!existingFavourite) {
      return;
    }

    setName(existingFavourite.name);
    setCategory(existingFavourite.category);
    setQuantity(String(existingFavourite.quantity));
    setPrice(String(existingFavourite.unitprice));
  }, [existingFavourite]);

  const saveFavourite = async () => {
    const trimmedName = name.trim();
    const trimmedCategory = category.trim();
    const normalizedQuantity = quantity.trim().replace(",", ".");
    const normalizedPrice = price.trim().replace(",", ".");

    if (!trimmedName) {
      setError(t("favouriteForm.nameRequired"));
      return;
    }
    if (!trimmedCategory) {
      setError(t("favouriteForm.categoryRequired"));
      return;
    }
    if (
      !/^\d+(?:\.\d{1,3})?$/.test(normalizedQuantity) ||
      !Number.isFinite(Number(normalizedQuantity)) ||
      Number(normalizedQuantity) <= 0
    ) {
      setError(t("favouriteForm.invalidQuantity"));
      return;
    }
    if (
      !/^\d+(?:\.\d{1,2})?$/.test(normalizedPrice) ||
      !Number.isFinite(Number(normalizedPrice))
    ) {
      setError(t("favouriteForm.invalidPrice"));
      return;
    }

    const catalogProduct = ITEMS_CATALOG.find(
      (item) => item.name.toLowerCase() === trimmedName.toLowerCase(),
    );
    const image = existingFavourite?.image ?? catalogProduct?.id;

    const favouriteData: Omit<Favourite, "id"> & { price: number } = {
      name: trimmedName,
      category: trimmedCategory,
      quantity: Number(normalizedQuantity),
      price: Number(normalizedPrice),
      listId: existingFavourite?.listId ?? "",
      unitprice: Number(normalizedPrice),
      isPurchased: existingFavourite?.isPurchased ?? false,
      ...(image ? { image } : {}),
    };

    setIsSaving(true);
    setError("");

    try {
      if (favouriteId) {
        await updateFavourite(favouriteId, favouriteData);
      } else {
        await addFavourite(favouriteData);
      }
      router.back();
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : t("favouriteForm.saveFailed"),
      );
    } finally {
      setIsSaving(false);
    }
  };

  if (loadError || isLoading || (favouriteId && !existingFavourite)) {
    const message = loadError
      ? loadError
      : isLoading
        ? t("favourites.loading")
        : t("favouriteForm.notFound");

    return (
      <SafeAreaView
        style={[
          sharedStyles.paddedScreen,
          { backgroundColor: colors.background },
        ]}
      >
        <Text
          style={[
            styles.message,
            { color: loadError ? colors.danger : colors.text },
          ]}
        >
          {message}
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.back()}
          style={[styles.secondaryButton, { borderColor: colors.border }]}
        >
          <Text style={{ color: colors.text }}>{t("common.cancel")}</Text>
        </Pressable>
      </SafeAreaView>
    );
  }

  const isEditing = Boolean(favouriteId);

  return (
    <SafeAreaView
      style={{ flex: 1, backgroundColor: colors.background }}
    >
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={styles.container}
        keyboardShouldPersistTaps="handled"
      >
        <Text style={[sharedStyles.sectionTitle, { color: colors.text }]}>
          {t(isEditing ? "favouriteForm.editTitle" : "favouriteForm.createTitle")}
        </Text>
        <Text style={[styles.subtitle, { color: colors.mutedText }]}>
          {t("favouriteForm.subtitle")}
        </Text>


        <Text style={[sharedStyles.formLabel, { color: colors.text }]}>
          {t("favouriteForm.name")}
        </Text>
        <TextInput
          accessibilityLabel={t("favouriteForm.name")}
          autoCapitalize="words"
          maxLength={80}
          onChangeText={setName}
          placeholder={t("favouriteForm.namePlaceholder")}
          placeholderTextColor={colors.mutedText}
          style={[
            sharedStyles.formInput,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              color: colors.text,
            },
          ]}
          value={name}
        />

        <Text style={[sharedStyles.formLabel, { color: colors.text }]}>
          {t("favouriteForm.category")}
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Select category"
          accessibilityState={{ expanded: categoryDropdownVisible }}
          onPress={() => setCategoryDropdownVisible((visible) => !visible)}
          style={({ pressed }) => [
            sharedStyles.categoryPicker,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              opacity: pressed ? 0.7 : 1,
            },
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
          {t("favouriteForm.quantity")}
        </Text>
        <TextInput
          accessibilityLabel={t("favouriteForm.quantity")}
          keyboardType="decimal-pad"
          onChangeText={setQuantity}
          placeholder="1"
          placeholderTextColor={colors.mutedText}
          style={[
            sharedStyles.formInput,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              color: colors.text,
            },
          ]}
          value={quantity}
        />

        <Text style={[sharedStyles.formLabel, { color: colors.text }]}>
          {t("favouriteForm.price")}
        </Text>
        <TextInput
          accessibilityLabel={t("favouriteForm.price")}
          keyboardType="decimal-pad"
          onChangeText={setPrice}
          placeholder={t("favouriteForm.pricePlaceholder")}
          placeholderTextColor={colors.mutedText}
          style={[
            sharedStyles.formInput,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
              color: colors.text,
            },
          ]}
          value={price}
        />

        {error ? (
          <Text
            accessibilityRole="alert"
            style={[styles.error, { color: colors.danger }]}
          >
            {error}
          </Text>
        ) : null}

        <CustomButton
          title={t(isEditing ? "favouriteForm.update" : "favouriteForm.create")}
          disabled={isSaving}
          onPress={() => void saveFavourite()}
          style={[
            styles.primaryButton,
            { backgroundColor: colors.primary },
            isSaving && styles.disabledButton,
          ]}
          textStyle={[sharedStyles.buttonText, { color: colors.onPrimary }]}
        />

        <Pressable
          accessibilityRole="button"
          onPress={() => router.back()}
          style={[styles.secondaryButton, { borderColor: colors.border }]}
        >
          <Text style={{ color: colors.text }}>{t("common.cancel")}</Text>
        </Pressable>

        <FavouriteCatalogPicker onAdded={() => router.back()} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
  },
  subtitle: {
    fontSize: 15,
    marginBottom: 24,
  },
  error: {
    marginBottom: 14,
  },
  primaryButton: {
    minHeight: 50,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 6,
    marginBottom: 12,
  },
  disabledButton: {
    opacity: 0.6,
  },
  secondaryButton: {
    minHeight: 50,
    borderWidth: 1,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  message: {
    fontSize: 16,
    marginBottom: 20,
  },
});

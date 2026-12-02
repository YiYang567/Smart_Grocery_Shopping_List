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

import CustomButton from "../../components/CustomButton";
import { useFavourites } from "../../context/favouritesContext";
import { useTheme } from "../../context/themeContext";
import type { Favourite } from "../../types/favourites";
import { testConnection } from "../../services/testConfiguration";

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
  const [quantity, setQuantity] = useState("1");
  const [price, setPrice] = useState("");
  const [error, setError] = useState("");
  const [isSaving, setIsSaving] = useState(false);


  useEffect(() => {
    if (!existingFavourite) {
      return;
    }

    setName(existingFavourite.name);
    setCategory(existingFavourite.category);
    setQuantity(String(existingFavourite.quantity));
    setPrice(String(existingFavourite.price));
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

    const favouriteData: Omit<Favourite, "id"> = {
      name: trimmedName,
      category: trimmedCategory,
      quantity: Number(normalizedQuantity),
      price: Number(normalizedPrice),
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
      <View
        style={[styles.container, { backgroundColor: colors.background }]}
      >
        <Text style={[styles.message, { color: loadError ? colors.danger : colors.text }]}>
          {message}
        </Text>
        <Pressable
          accessibilityRole="button"
          onPress={() => router.back()}
          style={[styles.secondaryButton, { borderColor: colors.border }]}
        >
          <Text style={{ color: colors.text }}>{t("common.cancel")}</Text>
        </Pressable>
        
      </View>
    );
  }

  const isEditing = Boolean(favouriteId);

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={styles.container}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={[styles.title, { color: colors.text }]}>
        {t(isEditing ? "favouriteForm.editTitle" : "favouriteForm.createTitle")}
      </Text>
      <Text style={[styles.subtitle, { color: colors.mutedText }]}>
        {t("favouriteForm.subtitle")}
      </Text>


      <Text style={[styles.label, { color: colors.text }]}>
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
          styles.input,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
            color: colors.text,
          },
        ]}
        value={name}
      />

      <Text style={[styles.label, { color: colors.text }]}>
        {t("favouriteForm.category")}
      </Text>
      <TextInput
        accessibilityLabel={t("favouriteForm.category")}
        autoCapitalize="words"
        maxLength={50}
        onChangeText={setCategory}
        placeholder={t("favouriteForm.categoryPlaceholder")}
        placeholderTextColor={colors.mutedText}
        style={[
          styles.input,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
            color: colors.text,
          },
        ]}
        value={category}
      />

      <Text style={[styles.label, { color: colors.text }]}>
        {t("favouriteForm.quantity")}
      </Text>
      <TextInput
        accessibilityLabel={t("favouriteForm.quantity")}
        keyboardType="decimal-pad"
        onChangeText={setQuantity}
        placeholder="1"
        placeholderTextColor={colors.mutedText}
        style={[
          styles.input,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
            color: colors.text,
          },
        ]}
        value={quantity}
      />

      <Text style={[styles.label, { color: colors.text }]}>
        {t("favouriteForm.price")}
      </Text>
      <TextInput
        accessibilityLabel={t("favouriteForm.price")}
        keyboardType="decimal-pad"
        onChangeText={setPrice}
        placeholder={t("favouriteForm.pricePlaceholder")}
        placeholderTextColor={colors.mutedText}
        style={[
          styles.input,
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
        textStyle={[
          styles.primaryButtonText,
          { color: colors.onPrimary },
        ]}
      />

      <Pressable
        accessibilityRole="button"
        onPress={() => router.back()}
        style={[styles.secondaryButton, { borderColor: colors.border }]}
      >
        <Text style={{ color: colors.text }}>{t("common.cancel")}</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 15,
    marginBottom: 24,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    marginBottom: 18,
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
  primaryButtonText: {
    fontSize: 16,
    fontWeight: "600",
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

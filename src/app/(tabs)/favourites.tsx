import { useRouter } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  FlatList,
  Pressable,
  Text,
  View,
} from "react-native";

import { ConfirmDialog } from "../../components/ConfirmDialog";
import CustomButton from "../../components/CustomButton";
import FavouriteCatalogPicker from "../../components/FavouriteCatalogPicker";
import ItemImagePicker from "../../components/ItemImagePicker";
import { useFavourites } from "../../context/favouritesContext";
import { useTheme } from "../../context/themeContext";
import { ITEMS_CATALOG } from "../../data/items";
import { favouritesStyles as styles } from "../../styles/favouritesStyles";
import { sharedStyles } from "../../styles/sharedStyles";

export default function Favourites() {
  const { t } = useTranslation();
  const router = useRouter();
  const { colors } = useTheme();
  const {
    favourites,
    isLoading,
    loadError,
    removeFavourite,
    updateFavourite,
  } = useFavourites();
  const [actionError, setActionError] = useState<string | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);

  const performRemove = (id: string) => {
    setActionError(null);
    void removeFavourite(id).catch((error: unknown) => {
      setActionError(
        error instanceof Error ? error.message : t("favourites.error"),
      );
    });
  };

  const confirmRemove = (id: string) => {
    setPendingDeleteId(id);
  };

  const updateFavouriteImage = (id: string, imageUri: string) => {
    setActionError(null);
    void updateFavourite(id, { image: imageUri }).catch((error: unknown) => {
      setActionError(
        error instanceof Error ? error.message : t("favourites.error"),
      );
    });
  };

  const listHeader = (
    <View>
      <Text style={[sharedStyles.sectionTitle, { color: colors.text }]}>
        {t("favourites.title")}
      </Text>
      <Text
        style={[
          sharedStyles.collectionSubtitle,
          { color: colors.mutedText },
        ]}
      >
        {t("favourites.subtitle")}
      </Text>

      <CustomButton
        title={t("favourites.add")}
        onPress={() => router.push("/favourites/create-fav")}
        style={[styles.addButton, { backgroundColor: colors.primary }]}
        textStyle={[sharedStyles.buttonText, { color: colors.onPrimary }]}
      />

      {actionError ? (
        <Text style={[styles.message, { color: colors.danger }]}>
          {actionError}
        </Text>
      ) : null}

      {loadError ? (
        <Text style={[styles.message, { color: colors.danger }]}>
          {loadError}
        </Text>
      ) : isLoading ? (
        <Text style={[styles.message, { color: colors.mutedText }]}>
          {t("favourites.loading")}
        </Text>
      ) : null}
    </View>
  );

  return (
    <View
      style={[sharedStyles.paddedScreen, { backgroundColor: colors.background }]}
    >
      <FlatList
        data={favourites}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={listHeader}
        ListFooterComponent={
          loadError || isLoading ? undefined : <FavouriteCatalogPicker />
        }
        ListEmptyComponent={
          loadError || isLoading ? undefined : (
            <Text style={[styles.message, { color: colors.mutedText }]}>
              {t("favourites.empty")}
            </Text>
          )
        }
        renderItem={({ item }) => {
          const catalogProduct = ITEMS_CATALOG.find(
            (product) => product.id === item.image,
          );
          const imageSource =
            catalogProduct?.image ??
            (item.image ? { uri: item.image } : undefined);

          return (
            <View
              style={[
                styles.card,
                {
                  backgroundColor: colors.card,
                  borderColor: colors.border,
                  zIndex: openMenuId === item.id ? 100 : 0,
                  elevation: openMenuId === item.id ? 10 : 0,
                },
              ]}
            >
              {imageSource ? (
                <View style={styles.itemImage}>
                  <ItemImagePicker
                    title={item.name}
                    image={imageSource}
                    size={54}
                    onImageSelected={(imageUri) =>
                      updateFavouriteImage(item.id, imageUri)
                    }
                  />
                </View>
              ) : null}
              <View style={styles.itemDetails}>
                <Text style={[styles.itemName, { color: colors.text }]}>
                  {item.name}
                </Text>
                <Text style={[styles.itemInfo, { color: colors.mutedText }]}>
                  {item.category} · {item.quantity}
                </Text>
              </View>
              <View
                style={[
                  styles.menuWrapper,
                  { zIndex: openMenuId === item.id ? 100 : 0 },
                ]}
              >
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`${item.name} options`}
                  accessibilityState={{ expanded: openMenuId === item.id }}
                  onPress={() =>
                    setOpenMenuId((currentId) =>
                      currentId === item.id ? null : item.id,
                    )
                  }
                  style={styles.menuButton}
                >
                  <Text style={[sharedStyles.menuIcon, { color: colors.text }]}>
                    ⋮
                  </Text>
                </Pressable>
                {openMenuId === item.id ? (
                  <View
                    style={[
                      styles.menu,
                      sharedStyles.overflowMenu,
                      {
                        backgroundColor: colors.card,
                        borderColor: colors.border,
                      },
                    ]}
                  >
                    <Pressable
                      accessibilityRole="button"
                      onPress={() => {
                        setOpenMenuId(null);
                        router.push({
                          pathname: "/favourites/create-fav",
                          params: { id: item.id },
                        });
                      }}
                      style={[sharedStyles.menuOption, styles.menuOption]}
                    >
                      <Text style={{ color: colors.text }}>
                        {t("common.edit")}
                      </Text>
                    </Pressable>
                    <Pressable
                      accessibilityRole="button"
                      onPress={() => {
                        setOpenMenuId(null);
                        confirmRemove(item.id);
                      }}
                      style={[sharedStyles.menuOption, styles.menuOption]}
                    >
                      <Text style={{ color: colors.danger }}>
                        {t("common.delete")}
                      </Text>
                    </Pressable>
                  </View>
                ) : null}
              </View>
            </View>
          );
        }}
      />

      <ConfirmDialog
        visible={pendingDeleteId !== null}
        title={t("favourites.removeTitle")}
        message={t("favourites.removeMessage")}
        confirmLabel={t("common.delete")}
        cancelLabel={t("common.cancel")}
        onCancel={() => setPendingDeleteId(null)}
        onConfirm={() => {
          if (pendingDeleteId) {
            performRemove(pendingDeleteId);
          }
          setPendingDeleteId(null);
        }}
      />
    </View>
  );
}

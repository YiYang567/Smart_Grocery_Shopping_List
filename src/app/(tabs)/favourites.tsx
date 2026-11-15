import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { useRouter } from "expo-router";

import CustomButton from "../../components/CustomButton";
import { ConfirmDialog } from "../../components/ConfirmDialog";
import { useFavourites } from "../../context/favouritesContext";
import { useTheme } from "../../context/themeContext";

export default function Favourites() {
  const { t } = useTranslation();
  const router = useRouter();
  const { colors } = useTheme();
  const {
    favourites,
    isLoading,
    loadError,
    removeFavourite,
  } = useFavourites();
  const [actionError, setActionError] = useState<string | null>(null);
  const [pendingDeleteId, setPendingDeleteId] = useState<string | null>(null);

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

  return (
    <View
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <Text style={[styles.title, { color: colors.text }]}>
        {t("favourites.title")}
      </Text>
      <Text style={[styles.subtitle, { color: colors.mutedText }]}>
        {t("favourites.subtitle")}
      </Text>

      <CustomButton
        title={t("favourites.add")}
        onPress={() => router.push("/favourites/create")}
        style={[styles.addButton, { backgroundColor: colors.primary }]}
        textStyle={[styles.addButtonText, { color: colors.onPrimary }]}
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
      ) : (
        <FlatList
          data={favourites}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <Text style={[styles.message, { color: colors.mutedText }]}>
              {t("favourites.empty")}
            </Text>
          }
          renderItem={({ item }) => (
            <View
              style={[
                styles.card,
                { backgroundColor: colors.card, borderColor: colors.border },
              ]}
            >
              <View style={styles.itemDetails}>
                <Text style={[styles.itemName, { color: colors.text }]}>
                  {item.name}
                </Text>
                <Text style={[styles.itemInfo, { color: colors.mutedText }]}>
                  {item.category} · {item.quantity} × {item.price.toFixed(2)}
                </Text>
              </View>
              <View style={styles.actions}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`${t("common.edit")} ${item.name}`}
                  onPress={() =>
                    router.push({
                      pathname: "/favourites/create",
                      params: { id: item.id },
                    })
                  }
                  style={[
                    styles.actionButton,
                    { borderColor: colors.border },
                  ]}
                >
                  <Text style={{ color: colors.text }}>
                    {t("common.edit")}
                  </Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={`${t("common.delete")} ${item.name}`}
                  onPress={() => confirmRemove(item.id)}
                  style={[
                    styles.actionButton,
                    { borderColor: colors.danger },
                  ]}
                >
                  <Text style={{ color: colors.danger }}>
                    {t("common.delete")}
                  </Text>
                </Pressable>
              </View>
            </View>
          )}
        />
      )}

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

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
  },
  addButton: {
    minHeight: 52,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  addButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
  listContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  message: {
    paddingVertical: 20,
    textAlign: "center",
  },
  card: {
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  itemDetails: {
    marginBottom: 12,
  },
  itemName: {
    fontSize: 17,
    fontWeight: "600",
    marginBottom: 4,
  },
  itemInfo: {
    fontSize: 14,
  },
  actions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 8,
  },
  actionButton: {
    minWidth: 76,
    minHeight: 40,
    borderWidth: 1,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 10,
  },
});

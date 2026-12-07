import { useRouter } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import AppImage from "../../components/AppImage";
//import { ConfirmDialog } from "../../components/ConfirmDialog";
import ShoppingListCard from "../../components/ShoppingListCard";
import { useShoppingItems } from "../../context/shoppingItemsContext";
import { useShoppingLists } from "../../context/shoppingListsContext";
import { useTheme } from "../../context/themeContext";
import { sharedStyles } from "../../styles/sharedStyles";

export default function Lists() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const router = useRouter();
  const { width: screenWidth } = useWindowDimensions();
  const listImageWidth = Math.min(screenWidth - 40, 450);
  //const { newList } = useLocalSearchParams<{ newList?: string }>();

  const { shoppingLists, deleteList } = useShoppingLists();
  const { items, deleteItem } = useShoppingItems();

  const [listToDelete, setListToDelete] = useState<{
    id: string;
    title: string;
  } | null>(null);

  const handleDeleteList = (id: string, title: string) => {
    setListToDelete({ id, title });
  };

  const handleConfirmDelete = () => {
    if (!listToDelete) return;

    items
      .filter((item) => item.listId === listToDelete.id)
      .forEach((item) => deleteItem(item.id));

    deleteList(listToDelete.id);
    setListToDelete(null);
  };

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={styles.content}
    >
      <Text style={[sharedStyles.sectionTitle, { color: colors.text }]}>
        {t("listsScreen.title")}
      </Text>

      <Text
        style={[sharedStyles.collectionSubtitle, { color: colors.mutedText }]}
      >
        {t("listsScreen.subtitle")}
      </Text>

      <Pressable
        style={[styles.createButton, { backgroundColor: colors.primary }]}
        onPress={() => router.push("/list/create")}
      >
        <Text style={[sharedStyles.buttonText, { color: colors.onPrimary }]}>
          + Create New List
        </Text>
      </Pressable>

      {shoppingLists.map((list) => (
        <ShoppingListCard
          key={list.id}
          title={list.title}
          itemCount={items.filter((item) => item.listId === list.id).length}
          onPress={() =>
            router.push({
              pathname: "/list/[id]",
              params: {
                id: list.id,
                title: list.title,
                itemCount: items
                  .filter((item) => item.listId === list.id)
                  .length.toString(),
              },
            })
          }
          onEdit={() =>
            router.push({
              pathname: "/list/edit",
              params: {
                id: list.id,
                title: list.title,
              },
            })
          }
          onDelete={() => handleDeleteList(list.id, list.title)}
        />
      ))}

      <View style={styles.imageContainer}>
        <AppImage
          source={require("../../../assets/images/list-page-image.jpeg")}
          width={listImageWidth}
          height={listImageWidth * 0.56}
          resizeMode="cover"
        />
      </View>

      <Modal
        visible={listToDelete !== null}
        transparent
        animationType="fade"
        onRequestClose={() => setListToDelete(null)}
      >
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.modalCard,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
              },
            ]}
          >
            <Text style={[styles.modalTitle, { color: colors.text }]}>
              Delete shopping list?
            </Text>

            <Text style={[styles.modalMessage, { color: colors.mutedText }]}>
              Delete "{listToDelete?.title}"? All items in this list will also
              be deleted. This cannot be undone.
            </Text>

            <Pressable
              accessibilityRole="button"
              onPress={handleConfirmDelete}
              style={[styles.modalButton, { backgroundColor: colors.danger }]}
            >
              <Text style={[styles.buttonText, { color: "#FFFFFF" }]}>
                Delete List
              </Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              onPress={() => setListToDelete(null)}
              style={[
                styles.modalButton,
                {
                  borderWidth: 1,
                  borderColor: colors.border,
                },
              ]}
            >
              <Text style={[styles.buttonText, { color: colors.text }]}>
                Keep List
              </Text>
            </Pressable>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: {
    flexGrow: 1,
    padding: 20,
  },
  createButton: {
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginBottom: 20,
  },
  imageContainer: {
    alignItems: "center",
    marginTop: 8,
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
    marginBottom: 12,
  },
  modalButton: {
    alignItems: "center",
    padding: 16,
    borderRadius: 10,
    marginTop: 12,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
  },
});

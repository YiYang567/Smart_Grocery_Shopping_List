import { useState } from "react";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import AppImage from "../../components/AppImage";
import { ConfirmDialog } from "../../components/ConfirmDialog";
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
  const { newList } = useLocalSearchParams<{ newList?: string }>();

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

      <Text style={[sharedStyles.collectionSubtitle, { color: colors.mutedText }]}>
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

<ConfirmDialog
  visible={listToDelete !== null}
  title="Delete shopping list?"
  message={`Delete "${listToDelete?.title}"? All items in this list will also be deleted. This cannot be undone.`}
  confirmLabel="Delete List"
  cancelLabel="Keep List"
  onCancel={() => setListToDelete(null)}
  onConfirm={handleConfirmDelete}
/>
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

});


import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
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
import ShoppingListCard from "../../components/ShoppingListCard";
import { useShoppingItems } from "../../context/shoppingItemsContext";
import { useTheme } from "../../context/themeContext";
import { sharedStyles } from "../../styles/sharedStyles";

type ShoppingList = {
  id: string;
  title: string;
  itemCount: number;
};

export default function Lists() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const router = useRouter();
  const { width: screenWidth } = useWindowDimensions();
  const listImageWidth = Math.min(screenWidth - 40, 450);
  const { newList } = useLocalSearchParams<{ newList?: string }>();

  const [shoppingLists, setShoppingLists] = useState<ShoppingList[]>([
    { id: "1", title: "Weekly Groceries", itemCount: 5 },
    { id: "2", title: "Weekend Shopping", itemCount: 3 },
  ]);
  const { items } = useShoppingItems();

  useEffect(() => {
    if (typeof newList === "string" && newList.trim()) {
      setShoppingLists((currentLists) => [
        ...currentLists,
        {
          id: Date.now().toString(),
          title: newList.trim(),
          itemCount: 0,
        },
      ]);

      router.setParams({ newList: undefined });
    }
  }, [newList, router]);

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
                itemCount: list.itemCount.toString(),
              },
            })
          }
        />
      ))}

      <View style={styles.imageContainer}>
        <AppImage
          source={require("../../../assets/images/list-page-image.jpeg")}
          width={listImageWidth}
          height={listImageWidth * 0.56}
        />
      </View>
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

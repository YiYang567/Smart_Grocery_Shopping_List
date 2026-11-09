
import { StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";

import ListHeader from "../../../components/ListHeader";
import { useTheme } from "../../../context/themeContext";
import EmptyState from "../../../components/EmptyState";

export default function ListDetails() {
  const { id, title, itemCount } = useLocalSearchParams<{
    id: string;
    title?: string;
    itemCount?: string;
  }>();

  const { colors } = useTheme();

  const listTitle = title || "Shopping List";
  const totalItems = Number(itemCount) || 0;

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.background },
      ]}
    >
      <ListHeader
        title={listTitle}
        itemCount={totalItems}
      />

      <View
        style={[
          styles.content,
          {
            backgroundColor: colors.card,
            borderColor: colors.border,
          },
        ]}
      >
        <EmptyState
        title="No items yet"
        message="Add items to your shopping list to get started."
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  content: {
    padding: 20,
    borderWidth: 1,
    borderRadius: 10,
    alignItems: "center",
  },
  message: {
    fontSize: 15,
    textAlign: "center",
  },
});

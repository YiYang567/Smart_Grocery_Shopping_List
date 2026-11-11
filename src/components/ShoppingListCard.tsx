import { StyleSheet, Text, View } from "react-native";
import { useTranslation } from "react-i18next";

import { useTheme } from "../context/themeContext";

type ShoppingListCardProps = {
  title: string;
  itemCount: number;
};

export default function ShoppingListCard({
  title,
  itemCount,
}: ShoppingListCardProps) {
  const { t } = useTranslation();
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: colors.card, borderColor: colors.border },
      ]}
    >
      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      <Text style={[styles.itemCount, { color: colors.mutedText }]}>
        {t("shopping.item", { count: itemCount })}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderRadius: 10,
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 5,
  },

  itemCount: {
    fontSize: 14,
  },
});
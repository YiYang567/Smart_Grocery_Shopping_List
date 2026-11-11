import { Pressable, StyleSheet, Text } from "react-native";

import { useTheme } from "../context/themeContext";

type ShoppingListCardProps = {
  title: string;
  itemCount: number;
  onPress: () => void;
};

export default function ShoppingListCard({
  title,
  itemCount,
  onPress,
}: ShoppingListCardProps) {
  const { colors } = useTheme();

  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
          opacity: pressed ? 0.7 : 1,
        },
      ]}
    >
      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>

      <Text style={[styles.itemCount, { color: colors.mutedText }]}>
        {itemCount} items
      </Text>
    </Pressable>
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

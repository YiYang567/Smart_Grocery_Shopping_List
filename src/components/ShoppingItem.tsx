
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useTheme } from "../context/themeContext";

export interface ShoppingItemProps {
  id: string;
  name: string;
  quantity: number;
  category: string;
  estimatedPrice: number;
  isPurchased: boolean;
  onTogglePurchase: (id: string) => void;
  onPress: (id: string) => void;
}

export default function ShoppingItem({
  id,
  name,
  quantity,
  category,
  estimatedPrice,
  isPurchased,
  onTogglePurchase,
  onPress,
}: ShoppingItemProps) {
  const { colors } = useTheme();
  const styles = createStyles(colors);

  return (
    <Pressable
      style={[styles.card, isPurchased && styles.cardPurchased]}
      onPress={() => onPress(id)}
    >
      <Pressable
        style={[styles.checkbox, isPurchased && styles.checkboxPurchased]}
        onPress={(event) => {
          event.stopPropagation();
          onTogglePurchase(id);
        }}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: isPurchased }}
        accessibilityLabel={`Mark ${name} as ${
          isPurchased ? "not purchased" : "purchased"
        }`}
      >
        {isPurchased && <Text style={styles.checkmark}>✓</Text>}
      </Pressable>

      <View style={styles.infoContainer}>
        <Text style={[styles.name, isPurchased && styles.textPurchased]}>
          {name}
        </Text>

        <Text style={styles.subtext}>
          Category: {category} | Quantity: {quantity}
        </Text>
      </View>

      <Text style={[styles.price, isPurchased && styles.textPurchased]}>
        €{estimatedPrice.toFixed(2)}
      </Text>
    </Pressable>
  );
}

const createStyles = (colors: ReturnType<typeof useTheme>["colors"]) =>
  StyleSheet.create({
    card: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: colors.card,
      padding: 16,
      marginVertical: 6,
      marginHorizontal: 16,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: colors.border,
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 3,
      elevation: 2,
    },

    cardPurchased: {
      opacity: 0.7,
    },

    checkbox: {
      width: 24,
      height: 24,
      borderRadius: 12,
      borderWidth: 2,
      borderColor: colors.mutedText,
      alignItems: "center",
      justifyContent: "center",
      marginRight: 12,
    },

    checkboxPurchased: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },

    checkmark: {
      color: colors.onPrimary,
      fontSize: 14,
      fontWeight: "bold",
    },

    infoContainer: {
      flex: 1,
    },

    name: {
      fontSize: 16,
      fontWeight: "bold",
      color: colors.text,
      marginBottom: 4,
    },

    subtext: {
      fontSize: 13,
      color: colors.mutedText,
    },

    price: {
      fontSize: 16,
      fontWeight: "bold",
      color: colors.text,
    },

    textPurchased: {
      textDecorationLine: "line-through",
      color: colors.mutedText,
    },
  });

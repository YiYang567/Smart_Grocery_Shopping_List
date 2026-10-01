import { Pressable, StyleSheet, Text, View } from "react-native";

import { lightTheme } from "../constants/Theme";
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
  return (
    <Pressable
      style={[styles.card, isPurchased && styles.cardPurchased]}
      onPress={() => onPress(id)}
    >
      {/* Left side: Purchase status checkbox */}
      <Pressable
        style={[styles.checkbox, isPurchased && styles.checkboxPurchased]}
        onPress={() => onTogglePurchase(id)}
      >
        {isPurchased && <Text style={styles.checkmark}>✓</Text>}
      </Pressable>

      {/* Center: Core product information */}
      <View style={styles.infoContainer}>
        <Text style={[styles.name, isPurchased && styles.textPurchased]}>
          {name}
        </Text>
        <Text style={styles.subtext}>
          Classification: {category} | quantity: {quantity}
        </Text>
      </View>

      {/* Right side: Price display */}
      <Text style={[styles.price, isPurchased && styles.textPurchased]}>
        €{estimatedPrice.toFixed(2)}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: lightTheme.colors.card,
    padding: 16,
    marginVertical: 6,
    marginHorizontal: 16,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  cardPurchased: {
    backgroundColor: lightTheme.colors.card,
    opacity: 0.7,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: lightTheme.colors.card,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  checkboxPurchased: {
    backgroundColor: lightTheme.colors.card,
    borderColor: lightTheme.colors.card,
  },
  checkmark: {
    color: lightTheme.colors.card,
    fontSize: 14,
    fontWeight: "bold",
  },
  infoContainer: {
    flex: 1,
  },
  name: {
    fontSize: lightTheme.fontSizes.medium,
    fontWeight: lightTheme.fontWeights.bold,
    color: lightTheme.colors.text,
    marginBottom: 4,
  },
  subtext: {
    fontSize: lightTheme.fontSizes.small,
    color: lightTheme.colors.secondaryText,
  },
  price: {
    fontSize: lightTheme.fontSizes.medium,
    fontWeight: lightTheme.fontWeights.bold,
    color: lightTheme.colors.text,
  },
  textPurchased: {
    textDecorationLine: "line-through",
    color: lightTheme.colors.secondaryText,
  },
});

import {
  Pressable,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType,
} from "react-native";

import { useTheme } from "../context/themeContext";
import CategoryBadge from "./CategoryBadge";
import ItemImagePicker from "./ItemImagePicker";

export interface ShoppingItemProps {
  id: string;
  name: string;
  quantity: number;
  category: string;
  estimatedPrice: number;
  image?: ImageSourcePropType;
  isPurchased: boolean;
  onTogglePurchase: (id: string) => void;
  onImageChange: (id: string, image: ImageSourcePropType) => void;
  onPress: (id: string) => void;
}

export default function ShoppingItem({
  id,
  name,
  quantity,
  category,
  estimatedPrice,
  image,
  isPurchased,
  onTogglePurchase,
  onImageChange,
  onPress,
}: ShoppingItemProps) {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.card,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
        },
        isPurchased && styles.cardPurchased,
      ]}
    >
      {/* Purchase checkbox */}
      <Pressable
        accessibilityRole="checkbox"
        accessibilityLabel={`Mark ${name} as purchased`}
        accessibilityState={{ checked: isPurchased }}
        hitSlop={8}
        onPress={() => onTogglePurchase(id)}
        style={[
          styles.checkbox,
          {
            borderColor: colors.primary,
            backgroundColor: isPurchased ? colors.primary : colors.card,
          },
        ]}
      >
        {isPurchased && (
          <Text style={[styles.checkmark, { color: colors.onPrimary }]}>✓</Text>
        )}
      </Pressable>

      {image !== undefined ? (
        <View style={styles.productImage}>
          <ItemImagePicker
            title={name}
            image={image}
            onImageSelected={(imageUri) =>
              onImageChange(id, { uri: imageUri })
            }
          />
        </View>
      ) : null}

      {/* Tap product information to edit */}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Edit ${name}`}
        onPress={() => onPress(id)}
        style={styles.details}
      >
        <View style={styles.infoContainer}>
          <Text
            style={[
              styles.name,
              { color: isPurchased ? colors.mutedText : colors.text },
              isPurchased && styles.textPurchased,
            ]}
          >
            {name}
          </Text>

          {/* Category badge and quantity */}
          <View style={styles.metaContainer}>
            <CategoryBadge category={category} />

            <Text style={[styles.subtext, { color: colors.mutedText }]}>
              Quantity: {quantity}
            </Text>
          </View>
        </View>

        {/* Estimated price */}
        <Text
          style={[
            styles.price,
            {
              color: isPurchased ? colors.mutedText : colors.text,
            },
            isPurchased && styles.textPurchased,
          ]}
        >
          €{estimatedPrice.toFixed(2)}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    marginVertical: 6,
    marginHorizontal: 16,
    borderRadius: 12,
    borderWidth: 1,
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
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  productImage: {
    marginRight: 12,
  },
  checkmark: {
    fontSize: 14,
    fontWeight: "bold",
  },
  details: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 4,
  },
  infoContainer: {
    flex: 1,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 6,
  },

  metaContainer: {
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
    gap: 8,
  },

  subtext: {
    fontSize: 12,
  },

  price: {
    fontSize: 16,
    fontWeight: "bold",
    flexShrink: 0,
  },

  textPurchased: {
    textDecorationLine: "line-through",
  },
});

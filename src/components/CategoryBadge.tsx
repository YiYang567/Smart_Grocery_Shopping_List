import { ITEM_CATEGORIES } from "@/constants/itemCategories";
import { StyleSheet, Text, View } from "react-native";

type CategoryBadgeProps = {
  category: string;
};

export default function CategoryBadge({ category }: CategoryBadgeProps) {
  const selectedCategory = ITEM_CATEGORIES.find(
    (item) => item.value === category,
  );

  const categoryColor = selectedCategory?.color ?? "#FFC107";
  const categoryLabel = selectedCategory?.label ?? "Other";

  return (
    <View
      style={[
        styles.badge,
        {
          backgroundColor: `${categoryColor}25`,
          borderColor: `${categoryColor}80`,
        },
      ]}
    >
      <Text
        style={[
          styles.text,
          {
            color: categoryColor,
          },
        ]}
      >
        {categoryLabel}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 16,
    borderWidth: 1,
    alignSelf: "flex-start",
  },
  text: {
    fontSize: 14,
    fontWeight: "600",
  },
});

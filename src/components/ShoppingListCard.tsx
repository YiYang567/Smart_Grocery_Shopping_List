import { StyleSheet, Text, View } from "react-native";

type ShoppingListCardProps = {
  title: string;
  itemCount: number;
};

export default function ShoppingListCard({
  title,
  itemCount,
}: ShoppingListCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.itemCount}>{itemCount} items</Text>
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
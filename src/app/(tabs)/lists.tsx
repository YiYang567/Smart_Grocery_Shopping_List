import { StyleSheet, Text, View } from "react-native";
import ShoppingListCard from "../../components/ShoppingListCard";

export default function Lists() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Shopping Lists</Text>

      <Text style={styles.subtitle}>
        Create and manage your shopping lists.
      </Text>

      <ShoppingListCard title="Weekly Groceries" itemCount={5} />

      <ShoppingListCard title="Weekend Shopping" itemCount={3} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 16,
    marginBottom: 20,
  },
});
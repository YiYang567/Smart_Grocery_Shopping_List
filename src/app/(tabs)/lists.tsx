import { StyleSheet, Text, View } from "react-native";
import ShoppingListCard from "../components/ShoppingListCard";
import { useTheme } from "../context/themeContext";

export default function Lists() {
  const { colors } = useTheme();

  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>
        My Shopping Lists
      </Text>
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>
        My Shopping Lists
      </Text>

      <Text style={[styles.subtitle, { color: colors.mutedText }]}>
      <Text style={[styles.subtitle, { color: colors.mutedText }]}>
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
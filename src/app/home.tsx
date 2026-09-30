import { StyleSheet, Text, View } from "react-native";

export default function Home() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Smart Grocery Shopping List</Text>

      <Text style={styles.welcome}>
        Welcome to your smart grocery shopping list!
      </Text>

      <Text style={styles.description}>
        Create and manage your shopping lists easily.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 16,
  },

  welcome: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 10,
  },

  description: {
    fontSize: 16,
    textAlign: "center",
  },
});

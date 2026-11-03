import { StyleSheet, Text, View } from "react-native";

import { useTheme } from "../../context/themeContext";

export default function Home() {
  const { colors } = useTheme();
  const { t } = useTranslation();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>
        Smart Grocery Shopping List
      </Text>

      <Text style={[styles.welcome, { color: colors.text }]}>
        Welcome to your smart grocery shopping list!
      </Text>

      <Text style={[styles.description, { color: colors.mutedText }]}>
        Create and manage your shopping lists easily.
      </Text>
    </View>
  );
}

function useTranslation(): { t: (key: string) => string } {
  return { t: (key) => key };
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




import { StyleSheet, Text, View } from "react-native";

import { useTheme } from "../../context/themeContext";

export default function Profile() {
  const { colors } = useTheme();

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.background },
      ]}
    >
      <Text style={[styles.title, { color: colors.text }]}>
        Profile
      </Text>

      <Text style={[styles.message, { color: colors.mutedText }]}>
        Profile screen coming soon.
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
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },

  message: {
    fontSize: 16,
  },
});

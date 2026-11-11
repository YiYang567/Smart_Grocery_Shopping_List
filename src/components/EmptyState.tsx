
import { StyleSheet, Text, View } from "react-native";

import { useTheme } from "../context/themeContext";

type EmptyStateProps = {
  title: string;
  message: string;
};

export default function EmptyState({
  title,
  message,
}: EmptyStateProps) {
  const { colors } = useTheme();

  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: colors.text }]}>
        {title}
      </Text>

      <Text style={[styles.message, { color: colors.mutedText }]}>
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
    textAlign: "center",
  },

  message: {
    fontSize: 14,
    textAlign: "center",
  },
});

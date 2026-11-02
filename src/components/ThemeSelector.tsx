import {
    StyleSheet,
    Switch,
    Text,
    View,
} from "react-native";

import { useTheme } from "../context/themeContext";

export default function ThemeSelector() {
  const { scheme, colors, toggleTheme } = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: colors.card,
          borderColor: colors.border,
        },
      ]}
    >
      <View style={styles.textContainer}>
        <Text
          style={[
            styles.title,
            {
              color: colors.text,
            },
          ]}
        >
          Dark Mode
        </Text>

        <Text
          style={[
            styles.subtitle,
            {
              color: colors.mutedText,
            },
          ]}
        >
          {scheme === "dark" ? "Dark theme" : "Light theme"}
        </Text>
      </View>

      <Switch
        value={scheme === "dark"}
        onValueChange={toggleTheme}
        trackColor={{
          false: colors.border,
          true: colors.primary,
        }}
        thumbColor={colors.card}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",

    padding: 16,

    borderWidth: 1,
    borderRadius: 10,
  },

  textContainer: {
    flex: 1,
  },

  title: {
    fontWeight: "500",
  },

  subtitle: {
    marginTop: 4,
  },
});
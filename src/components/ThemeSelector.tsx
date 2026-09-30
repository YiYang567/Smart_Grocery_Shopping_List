import {
    StyleSheet,
    Switch,
    Text,
    View,
} from "react-native";

import { useTheme } from "../context/themeContext";

export default function ThemeSelector() {
  const {
    theme,
    isDarkMode,
    toggleTheme,
  } = useTheme();

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: theme.colors.card,
          borderColor: theme.colors.border,
        },
      ]}
    >
      <View style={styles.textContainer}>
        <Text
          style={[
            styles.title,
            {
              color: theme.colors.text,
              fontSize: theme.fontSizes.medium,
            },
          ]}
        >
          Dark Mode
        </Text>

        <Text
          style={[
            styles.subtitle,
            {
              color: theme.colors.secondaryText,
              fontSize: theme.fontSizes.small,
            },
          ]}
        >
          {isDarkMode ? "Dark theme" : "Light theme"}
        </Text>
      </View>

      <Switch
        value={isDarkMode}
        onValueChange={toggleTheme}
        trackColor={{
          false: theme.colors.border,
          true: theme.colors.primary,
        }}
        thumbColor={theme.colors.card}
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
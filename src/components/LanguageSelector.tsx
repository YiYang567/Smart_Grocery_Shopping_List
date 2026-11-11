import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { useTheme } from "../context/themeContext";
import { Icon } from "./icon";

type Language = "en" | "fi";

export default function LanguageSelector() {
  const { i18n, t } = useTranslation();
  const { colors } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const currentLanguage = (i18n.resolvedLanguage ?? i18n.language).toLowerCase();

  const changeLanguage = (language: Language) => {
    void i18n.changeLanguage(language);
    setIsOpen(false);
  };

  return (
    <View style={styles.container}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={t("settings.changeLanguage")}
        accessibilityState={{ expanded: isOpen }}
        hitSlop={10}
        onPress={() => setIsOpen((open) => !open)}
        style={styles.globeButton}
      >
        <Icon name="globe" size={24} color={colors.text} />
      </Pressable>

      {isOpen && (
        <View style={styles.options}>
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected: currentLanguage.startsWith("en") }}
            onPress={() => changeLanguage("en")}
            style={[
              styles.button,
              { borderColor: colors.border },
              currentLanguage.startsWith("en") && styles.selectedButton,
            ]}
          >
            <Text style={[styles.buttonText, { color: colors.text }]}>
              🇬🇧 EN
            </Text>
          </Pressable>

          <Pressable
            accessibilityRole="button"
            accessibilityState={{ selected: currentLanguage.startsWith("fi") }}
            onPress={() => changeLanguage("fi")}
            style={[
              styles.button,
              { borderColor: colors.border },
              currentLanguage.startsWith("fi") && styles.selectedButton,
            ]}
          >
            <Text style={[styles.buttonText, { color: colors.text }]}>
              🇫🇮 FI
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  globeButton: {
    padding: 6,
  },
  options: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  button: {
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 8,
    borderWidth: 1,
  },
  selectedButton: {
    backgroundColor: "#4F7CFF",
    borderColor: "#4F7CFF",
  },

  buttonText: {
    fontSize: 14,
    fontWeight: "600",
  },
});
import { View, Text, Pressable, StyleSheet } from "react-native";
import { useTranslation } from "react-i18next";

export default function LanguageSelector() {
  const { i18n } = useTranslation();

  const changeLanguage = (language: "en" | "fi") => {
    i18n.changeLanguage(language);
  };

  return (
    <View style={styles.container}>
      <Pressable
        onPress={() => changeLanguage("en")}
        style={[
          styles.button,
          i18n.language === "en" && styles.selectedButton,
        ]}
      >
        <Text style={styles.buttonText}>🇬🇧 EN</Text>
      </Pressable>

      <Pressable
        onPress={() => changeLanguage("fi")}
        style={[
          styles.button,
          i18n.language === "fi" && styles.selectedButton,
        ]}
      >
        <Text style={styles.buttonText}>🇫🇮 FI</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  button: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#CCCCCC",
  },

  selectedButton: {
    backgroundColor: "#4F7CFF",
    borderColor: "#4F7CFF",
  },

  buttonText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#222222",
  },
});
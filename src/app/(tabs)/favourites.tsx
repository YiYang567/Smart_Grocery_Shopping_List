import { useTranslation } from "react-i18next";
import { StyleSheet, Text, View } from "react-native";

import { useTheme } from "../../context/themeContext";

export default function Home() {
  const { t } = useTranslation();
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>
        {t("faviourites.title")}
      </Text>

      <Text style={[styles.subtitle, { color: colors.text }]}>
        {t("faviourites.subtitle")}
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

  subtitle: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 10,
  },

});


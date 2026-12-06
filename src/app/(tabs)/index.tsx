import { StyleSheet, Text, View } from "react-native";
import { useTranslation } from "react-i18next";

import { useTheme } from "../../context/themeContext";
import { sharedStyles } from "../../styles/sharedStyles";

export default function Home() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[sharedStyles.homeTitle, { color: colors.brand }]}>
        {t("home.title")}
      </Text>

      <Text style={[sharedStyles.homeWelcome, { color: colors.text }]}>
        {t("home.welcome")}
      </Text>

      <Text style={[sharedStyles.homeDescription, { color: colors.mutedText }]}>
        {t("home.description")}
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
});

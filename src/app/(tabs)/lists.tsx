import { StyleSheet, Text, View } from "react-native";
import { useTranslation } from "react-i18next";

import ShoppingListCard from "../../components/ShoppingListCard";
import { useTheme } from "../../context/themeContext";

export default function Lists() {
  const { t } = useTranslation();
  const { colors } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <Text style={[styles.title, { color: colors.text }]}>
        {t("listsScreen.title")}
      </Text>

      <Text style={[styles.subtitle, { color: colors.mutedText }]}>
        {t("listsScreen.subtitle")}
      </Text>

      <ShoppingListCard
        title={t("listsScreen.weeklyGroceries")}
        itemCount={5}
      />

      <ShoppingListCard
        title={t("listsScreen.weekendShopping")}
        itemCount={3}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 8,
  },

  subtitle: {
    fontSize: 16,
    marginBottom: 20,
  },
});
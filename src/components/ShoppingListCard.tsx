import { useState } from "react";
import { Platform, Pressable, StyleSheet, Text, View } from "react-native";
import { useTranslation } from "react-i18next";

import { useTheme } from "../context/themeContext";

type ShoppingListCardProps = {
  title: string;
  itemCount: number;
  onPress: () => void;
  onEdit: () => void;
  onDelete: () => void;
};

export default function ShoppingListCard({
  title,
  itemCount,
  onPress,
  onEdit,
  onDelete,
}: ShoppingListCardProps) {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const [menuVisible, setMenuVisible] = useState(false);

  const handleEdit = () => {
    setMenuVisible(false);
    onEdit();
  };

  const handleDelete = () => {
    setMenuVisible(false);
    onDelete();
  };

  return (
    <View
      style={[
  styles.card,
  {
    backgroundColor: colors.card,
    borderColor: colors.border,
    zIndex: menuVisible ? 100 : 0,
    elevation: menuVisible ? 10 : 0,
  },
]}
    >
      <Pressable
        style={styles.cardContent}
        onPress={onPress}
      >
        <Text style={[styles.title, { color: colors.text }]}>
          {title}
        </Text>

        <Text style={[styles.itemCount, { color: colors.mutedText }]}>
          {t("shopping.item", { count: itemCount })}
        </Text>
      </Pressable>

          <View
        style={[
          styles.menuWrapper,
          { zIndex: menuVisible ? 100 : 0 },
        ]}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Shopping list options"
          onPress={() => setMenuVisible((visible) => !visible)}
          style={styles.menuButton}
        >
          <Text style={[styles.menuIcon, { color: colors.text }]}>⋮</Text>
        </Pressable>

        {menuVisible && (
          <View
            style={[
              styles.menu,
              {
                backgroundColor: colors.card,
                borderColor: colors.border,
              },
            ]}
          >
            <Pressable style={styles.menuOption} onPress={handleEdit}>
              <Text style={{ color: colors.text }}>Edit List</Text>
            </Pressable>

            <Pressable style={styles.menuOption} onPress={handleDelete}>
              <Text style={{ color: "#DC2626" }}>Delete List</Text>
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderRadius: 10,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      android: {
        elevation: 3,
      },
      default: {},
    }),
  },

  cardContent: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 5,
  },
  itemCount: {
    fontSize: 14,
  },
  menuButton: {
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  menuIcon: {
    fontSize: 24,
    fontWeight: "bold",
  },
  menu: {
    position: "absolute",
    top: 35,
    right: 0,
    zIndex: 10,
    elevation: 5,
    minWidth: 130,
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 5,
  },
  menuOption: {
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  menuWrapper: {
    position: "relative",
  },
});
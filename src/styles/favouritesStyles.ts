import { StyleSheet } from "react-native";

export const favouritesStyles = StyleSheet.create({
  addButton: {
    minHeight: 52,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  listContent: {
    flexGrow: 1,
    paddingBottom: 20,
  },
  message: {
    paddingVertical: 20,
    textAlign: "center",
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    marginBottom: 12,
  },
  itemDetails: {
    flex: 1,
  },
  itemImage: {
    marginRight: 12,
  },
  itemName: {
    fontSize: 17,
    fontWeight: "600",
    marginBottom: 4,
  },
  itemInfo: {
    fontSize: 14,
  },
  menuWrapper: {
    position: "relative",
  },
  menuButton: {
    minWidth: 40,
    minHeight: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  menuIcon: {
    fontSize: 24,
    fontWeight: "bold",
  },
  menu: {
    position: "absolute",
    top: 40,
    right: 0,
    zIndex: 10,
    elevation: 5,
    minWidth: 130,
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 5,
  },
  menuOption: {
    minHeight: 44,
    justifyContent: "center",
    paddingHorizontal: 14,
  },
});

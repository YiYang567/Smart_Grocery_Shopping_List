import { StyleSheet } from "react-native";

export const catalogStyles = StyleSheet.create({
  searchInput: {
    borderWidth: 1,
    paddingHorizontal: 16,
    marginBottom: 12,
    fontSize: 16,
  },
  productCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 10,
    marginBottom: 8,
    borderWidth: 1,
    borderRadius: 12,
  },
  productDetails: {
    flex: 1,
    marginHorizontal: 12,
  },
  productName: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  productPrice: {
    fontSize: 14,
  },
  emptyMessage: {
    paddingVertical: 16,
    textAlign: "center",
  },
});

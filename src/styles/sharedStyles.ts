import { StyleSheet } from "react-native";

export const sharedStyles = StyleSheet.create({
  paddedScreen: {
    flex: 1,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 8,
  },
  homeTitle: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 16,
  },
  homeWelcome: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 10,
  },
  homeDescription: {
    fontSize: 16,
    textAlign: "center",
  },
  collectionSubtitle: {
    fontSize: 16,
    marginBottom: 20,
  },
  formLabel: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },
  formInput: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    marginBottom: 18,
  },
  categoryPicker: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  categorySelected: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  categoryPickerText: {
    fontSize: 16,
    fontWeight: "500",
  },
  dropdownArrow: {
    fontSize: 12,
  },
  categoryDropdown: {
    borderWidth: 1,
    borderRadius: 10,
    marginTop: -10,
    marginBottom: 18,
    overflow: "hidden",
  },
  categoryOption: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingVertical: 12,
    gap: 10,
  },
  categoryDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  categoryOptionText: {
    fontSize: 15,
    flex: 1,
  },
  checkMark: {
    fontSize: 18,
    fontWeight: "bold",
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
  },
  overflowMenu: {
    position: "absolute",
    right: 0,
    zIndex: 10,
    elevation: 5,
    minWidth: 130,
    borderWidth: 1,
    borderRadius: 8,
    paddingVertical: 5,
  },
  menuIcon: {
    fontSize: 24,
    fontWeight: "bold",
  },
  menuOption: {
    paddingHorizontal: 14,
  },
  itemFormContainer: {
    flex: 1,
  },
  itemFormContent: {
    padding: 20,
    paddingBottom: 40,
  },
  itemFormInput: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 18,
  },
  itemFormHint: {
    fontSize: 13,
    marginBottom: 16,
  },
  itemFormError: {
    fontSize: 14,
    marginBottom: 16,
  },
  itemFormButton: {
    alignItems: "center",
    padding: 16,
    borderRadius: 10,
  },
  itemSubtotal: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
});

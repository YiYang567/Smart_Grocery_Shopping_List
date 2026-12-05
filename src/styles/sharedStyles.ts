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
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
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
  itemSubtotal: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
});

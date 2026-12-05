import { StyleSheet } from "react-native";

export const authStyles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 24,
  },
  content: {
    width: "100%",
    maxWidth: 450,
    alignSelf: "center",
  },
  logo: {
    fontSize: 48,
    textAlign: "center",
    marginBottom: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
  },
  form: {
    width: "100%",
  },
  passwordSection: {
    position: "relative",
  },
  showPasswordButton: {
    position: "absolute",
    right: 14,
    top: 38,
    zIndex: 1,
  },
  showPasswordText: {
    color: "#2E7D32",
    fontWeight: "600",
  },
  message: {
    fontSize: 14,
    textAlign: "center",
    marginTop: 16,
  },
  footerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 25,
  },
  footerLink: {
    color: "#2E7D32",
    fontWeight: "bold",
  },
});

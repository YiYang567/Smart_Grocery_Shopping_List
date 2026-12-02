import { useState } from "react";
import { useRouter } from "expo-router";
import { useTranslation } from "react-i18next";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import AuthInput from "../../components/AuthInput";
import CustomButton from "../../components/CustomButton";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/themeContext";

export default function Home() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const { user, loading, login } = useAuth();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogin = async () => {
    const normalizedEmail = email.trim();

    if (!normalizedEmail || !password) {
      setMessage("Please enter your email and password.");
      return;
    }

    if (!normalizedEmail.includes("@")) {
      setMessage("Please enter a valid email address.");
      return;
    }

    setMessage("");
    setIsSubmitting(true);

    try {
      await login(normalizedEmail, password);
    } catch (error: unknown) {
      setMessage(
        error instanceof Error ? error.message : "Login failed. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.content}>
          <Text style={[styles.title, { color: colors.text }]}>
            {t("home.title")}
          </Text>

          <Text style={[styles.welcome, { color: colors.text }]}>
            {t("home.welcome")}
          </Text>

          <Text style={[styles.description, { color: colors.mutedText }]}>
            {t("home.description")}
          </Text>

          {loading ? (
            <Text style={[styles.status, { color: colors.mutedText }]}>
              Checking your account...
            </Text>
          ) : user ? (
            <Text style={[styles.status, { color: colors.text }]}>
              Signed in as {user.displayName}
            </Text>
          ) : (
            <View style={styles.authForm}>
              <Text style={[styles.authTitle, { color: colors.text }]}>
                Sign in to your account
              </Text>

              <AuthInput
                label="Email"
                placeholder="Enter your email"
                value={email}
                onChangeText={(value) => {
                  setEmail(value);
                  setMessage("");
                }}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
              <AuthInput
                label="Password"
                placeholder="Enter your password"
                value={password}
                onChangeText={(value) => {
                  setPassword(value);
                  setMessage("");
                }}
                secureTextEntry
                autoCapitalize="none"
              />

              <CustomButton
                title={isSubmitting ? "Signing in..." : "Log In"}
                onPress={() => void handleLogin()}
                disabled={isSubmitting}
                style={[styles.button, { backgroundColor: colors.primary }]}
                textStyle={{ color: colors.onPrimary }}
              />
              <CustomButton
                title="Register"
                onPress={() => router.push("/register")}
                style={[styles.button, { backgroundColor: colors.card }]}
                textStyle={{ color: colors.text }}
              />

              {message ? (
                <Text
                  accessibilityRole="alert"
                  style={[styles.message, { color: colors.danger }]}
                >
                  {message}
                </Text>
              ) : null}
            </View>
          )}
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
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
  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 16,
  },
  welcome: {
    fontSize: 18,
    textAlign: "center",
    marginBottom: 10,
  },
  description: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 28,
  },
  status: {
    fontSize: 16,
    textAlign: "center",
    marginTop: 16,
  },
  authForm: {
    width: "100%",
  },
  authTitle: {
    fontSize: 20,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 20,
  },
  button: {
    marginTop: 10,
  },
  message: {
    marginTop: 16,
    textAlign: "center",
  },
});

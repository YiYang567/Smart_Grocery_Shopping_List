import { useRouter } from "expo-router";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

import AppImage from "../../components/AppImage";
import AppLogo from "../../components/AppLogo";
import AuthInput from "../../components/AuthInput";
import CustomButton from "../../components/CustomButton";
import { useAuth } from "../../context/authContext";
import { useTheme } from "../../context/themeContext";
import { authStyles } from "../../styles/authStyles";
import { sharedStyles } from "../../styles/sharedStyles";

export default function Home() {
  const { t } = useTranslation();
  const { colors } = useTheme();
  const { user, loading, login } = useAuth();
  const router = useRouter();
  const { width: screenWidth } = useWindowDimensions();
  const homeImageWidth = Math.min(screenWidth - 48, 450);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const isLoginDisabled =
    email.trim().length === 0 || password.length === 0 || isSubmitting;

  const handleLogin = async () => {
    if (isLoginDisabled) {
      return;
    }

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
        error instanceof Error
          ? error.message
          : "Login failed. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[authStyles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={authStyles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={authStyles.content}>
          <Text
            style={[
              sharedStyles.homeTitle,
              styles.titleFont,
              { color: colors.brand },
            ]}
          >
            {t("home.title")}
          </Text>

          <View style={styles.brandLogo}>
            <AppLogo size={96} />
          </View>

          <Text style={[sharedStyles.homeWelcome, { color: colors.text }]}>
            {t("home.welcome")}
          </Text>

          <Text
            style={[
              sharedStyles.homeDescription,
              styles.descriptionSpacing,
              { color: colors.mutedText },
            ]}
          >
            {t("home.description")}
          </Text>

          <View style={styles.imageContainer}>
            <AppImage
              source={require("../../../assets/images/home-page.jpeg")}
              width={homeImageWidth}
              height={homeImageWidth * 0.56}
              resizeMode="cover"
            />
          </View>

          {loading ? (
            <Text style={[styles.status, { color: colors.mutedText }]}>
              Checking your account...
            </Text>
          ) : user ? (
            <Text style={[sharedStyles.homeTitle, { color: colors.text }]}>
              Welcome, {user.displayName}!
            </Text>
          ) : (
            <View style={authStyles.form}>
              <Text style={[styles.authTitle, { color: colors.text }]}>
                Welcome !
              </Text>
              <Text
                style={[
                  sharedStyles.homeDescription,
                  styles.descriptionSpacing,
                  { color: colors.mutedText },
                ]}
              >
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
                title={isSubmitting ? "Signing in..." : "Login"}
                onPress={() => void handleLogin()}
                disabled={isLoginDisabled}
                style={[
                  styles.button,
                  {
                    backgroundColor: colors.primary,
                    opacity: isLoginDisabled ? 0.65 : 1,
                  },
                ]}
                textStyle={{ color: colors.onPrimary }}
              />
              <CustomButton
                title="Register"
                onPress={() => router.push("/register")}
                style={[
                  styles.button,
                  {
                    backgroundColor: colors.card,
                    borderWidth: 1,
                    borderColor: colors.primary,
                  },
                ]}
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
  titleFont: {
    fontFamily: Platform.OS === "ios" ? "HelveticaNeue-Bold" : "Roboto-Bold",
  },
  brandLogo: {
    alignItems: "center",
    marginBottom: 12,
  },
  descriptionSpacing: {
    marginBottom: 28,
  },
  imageContainer: {
    alignItems: "center",
    marginBottom: 20,
  },
  status: {
    fontSize: 16,
    textAlign: "center",
    marginTop: 16,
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

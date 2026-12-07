import { useRouter } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";

import AppLogo from "../components/AppLogo";
import AuthInput from "../components/AuthInput";
import CustomButton from "../components/CustomButton";
import { useTheme } from "../context/themeContext";
import { authStyles } from "../styles/authStyles";
import { useTranslation } from "react-i18next";
import { login } from "../services/auth";

export default function Login() {
  const { colors } = useTheme();
  const { t } = useTranslation();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const isLoginDisabled =
    email.trim().length === 0 || password.length === 0 || isLoading;

  const handleLogin = async () => {
    if (isLoginDisabled) {
      return;
    }

    setMessage("");

    if (!email.trim() || !password) {
      setMessage("Please enter your email and password.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setMessage("Please enter a valid email address.");
      return;
    }

    try {
      setIsLoading(true);

      await login(email.trim().toLowerCase(), password);

      router.replace("/(tabs)/home");
    } catch (error) {
      if (error instanceof Error) {
        setMessage(error.message);
      } else {
        setMessage("Login failed. Please try again.");
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = () => {
    router.push("/register");
  };

  return (
    <KeyboardAvoidingView
      style={[
        authStyles.container,
        { backgroundColor: colors.background },
      ]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={authStyles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={authStyles.content}>
          <View style={styles.branding}>
            <AppLogo size={110} />
            <Text style={[styles.brandTitle, { color: colors.brand }]}>
              {t("home.title")}
            </Text>
          </View>

          <Text style={[authStyles.title, { color: colors.text }]}>
            Welcome Back!
          </Text>

          <Text style={[styles.subtitle, { color: colors.mutedText }]}>
            Sign in to your account
          </Text>

          <View style={authStyles.form}>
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

            <View style={authStyles.passwordSection}>
              <AuthInput
                label="Password"
                placeholder="Enter your password"
                value={password}
                onChangeText={(value) => {
                  setPassword(value);
                  setMessage("");
                }}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                containerStyle={styles.passwordInputContainer}
              />

              <Pressable
                style={authStyles.showPasswordButton}
                onPress={() => setShowPassword(!showPassword)}
              >
                <Text style={authStyles.showPasswordText}>
                  {showPassword ? "Hide" : "Show"}
                </Text>
              </Pressable>
            </View>

            <CustomButton
              title={isLoading ? "Logging in..." : "Login"}
              onPress={handleLogin}
              disabled={isLoginDisabled}
              style={{
                backgroundColor: colors.primary,
                opacity: isLoginDisabled ? 0.65 : 1,
              }}
              textStyle={{ color: colors.onPrimary }}
            />

            {message !== "" && (
              <Text style={[authStyles.message, styles.message]}>
                {message}
              </Text>
            )}

            <View style={authStyles.footerContainer}>
              <Text style={{ color: colors.mutedText }}>
                Don't have an account?
              </Text>

              <Pressable onPress={handleRegister}>
                <Text style={authStyles.footerLink}>
                  {" "}Register
                </Text>
              </Pressable>
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  branding: {
    alignItems: "center",
    marginBottom: 20,
  },
  brandTitle: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginTop: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 35,
  },

  passwordInputContainer: {
    marginBottom: 25,
  },

  message: {
    color: "#4A90E2",
  },
});

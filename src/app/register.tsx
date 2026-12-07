import { useRouter } from "expo-router";
import { useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

import AppImage from "../components/AppImage";
import AuthInput from "../components/AuthInput";
import CustomButton from "../components/CustomButton";
import { useAuth } from "../context/authContext";
import { useTheme } from "../context/themeContext";
import { authStyles } from "../styles/authStyles";

type RegisterField = "name" | "email" | "password" | "confirmPassword";
type TouchedFields = Record<RegisterField, boolean>;

function getNameError(value: string) {
  return value.trim() ? undefined : "Full name is required.";
}

function getEmailError(value: string) {
  const email = value.trim();
  if (!email) {
    return "Email address is required.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return "Enter a valid email address.";
  }
  return undefined;
}

function getPasswordError(value: string) {
  if (!value) {
    return "Password is required.";
  }
  if (value.length < 6) {
    return "Password must be at least 6 characters.";
  }
  return undefined;
}

function getConfirmPasswordError(value: string, password: string) {
  if (!value) {
    return "Please confirm your password.";
  }
  if (value !== password) {
    return "Passwords do not match.";
  }
  return undefined;
}

export default function Register() {
  const { colors } = useTheme();
  const { register } = useAuth();
  const router = useRouter();
  const { width: screenWidth } = useWindowDimensions();
  const registerImageWidth = Math.min(screenWidth - 48, 450);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [touched, setTouched] = useState<TouchedFields>({
    name: false,
    email: false,
    password: false,
    confirmPassword: false,
  });
  const errors = {
    name: touched.name ? getNameError(name) : undefined,
    email: touched.email ? getEmailError(email) : undefined,
    password: touched.password ? getPasswordError(password) : undefined,
    confirmPassword:
      touched.confirmPassword || confirmPassword.length > 0
        ? getConfirmPasswordError(confirmPassword, password)
        : undefined,
  };
  const isRegisterDisabled =
    name.trim().length === 0 ||
    email.trim().length === 0 ||
    password.length === 0 ||
    confirmPassword.length === 0 ||
    isSubmitting;

  const handleRegister = async () => {
    if (isRegisterDisabled) {
      return;
    }

    setTouched({
      name: true,
      email: true,
      password: true,
      confirmPassword: true,
    });
    setMessage("");
    const displayName = name.trim();
    const normalizedEmail = email.trim();

    if (
      getNameError(name) ||
      getEmailError(email) ||
      getPasswordError(password) ||
      getConfirmPasswordError(confirmPassword, password)
    ) {
      return;
    }

    setIsSubmitting(true);

    try {
      await register(normalizedEmail, password, displayName);
      router.replace("/(tabs)/home");
    } catch (error: unknown) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Registration failed. Please try again.",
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
          <Text style={[authStyles.title, { color: colors.text }]}>
            Create Account
          </Text>

          <Text style={[styles.subtitle, { color: colors.mutedText }]}>
            Join us and start shopping!
          </Text>

          <View style={authStyles.form}>
            <AuthInput
              label="Full Name"
              placeholder="Enter your full name"
              value={name}
              onChangeText={(value) => {
                setName(value);
                setMessage("");
              }}
              onBlur={() =>
                setTouched((current) => ({ ...current, name: true }))
              }
              error={errors.name}
              autoCapitalize="words"
            />

            <AuthInput
              label="Email"
              placeholder="Enter your email"
              value={email}
              onChangeText={(value) => {
                setEmail(value);
                setMessage("");
              }}
              onBlur={() =>
                setTouched((current) => ({ ...current, email: true }))
              }
              error={errors.email}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />

            <View style={authStyles.passwordSection}>
              <AuthInput
                label="Password"
                placeholder="At least 6 characters"
                value={password}
                onChangeText={(value) => {
                  setPassword(value);
                  setMessage("");
                }}
                onBlur={() =>
                  setTouched((current) => ({ ...current, password: true }))
                }
                error={errors.password}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                containerStyle={styles.passwordInputContainer}
              />
              <Pressable
                accessibilityRole="button"
                onPress={() => setShowPassword((visible) => !visible)}
                style={authStyles.showPasswordButton}
              >
                <Text style={authStyles.showPasswordText}>
                  {showPassword ? "Hide" : "Show"}
                </Text>
              </Pressable>
            </View>

            <AuthInput
              label="Confirm Password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChangeText={(value) => {
                setConfirmPassword(value);
                setMessage("");
              }}
              onBlur={() =>
                setTouched((current) => ({
                  ...current,
                  confirmPassword: true,
                }))
              }
              error={errors.confirmPassword}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
            />

            <CustomButton
              title={isSubmitting ? "Creating account..." : "Register"}
              onPress={() => void handleRegister()}
              disabled={isRegisterDisabled}
              style={{
                backgroundColor: colors.primary,
                opacity: isRegisterDisabled ? 0.65 : 1,
              }}
              textStyle={{ color: colors.onPrimary }}
            />

            {message ? (
              <Text
                accessibilityRole="alert"
                style={[authStyles.message, { color: colors.danger }]}
              >
                {message}
              </Text>
            ) : null}

            <View style={authStyles.footerContainer}>
              <Text style={{ color: colors.mutedText }}>
                Already have an account?
              </Text>
              <Pressable onPress={() => router.replace("/(tabs)/home")}>
                <Text style={authStyles.footerLink}> Login</Text>
              </Pressable>
            </View>

            <View style={styles.imageContainer}>
              <AppImage
                source={require("../../assets/images/register-image.jpeg")}
                width={registerImageWidth}
                height={registerImageWidth * 0.56}
                resizeMode="cover"
              />
            </View>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 30,
  },
  passwordInputContainer: {
    marginBottom: 18,
  },
  imageContainer: {
    alignItems: "center",
    marginTop: 20,
  },
});
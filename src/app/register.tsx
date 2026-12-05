
import { useState } from "react";
import { useRouter } from "expo-router";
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
import { useTheme } from "../context/themeContext";
import AuthInput from "../components/AuthInput";
import CustomButton from "../components/CustomButton";
import { useAuth } from "../context/AuthContext";
import { authStyles } from "../styles/authStyles";
import AppImage from "../components/AppImage";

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

  const handleRegister = async () => {
    setMessage("");
    const displayName = name.trim();
    const normalizedEmail = email.trim();

    if (
      !displayName ||
      !normalizedEmail ||
      !password ||
      !confirmPassword
    ) {
      setMessage("Please fill in all fields.");
      return;
    }

    if (!normalizedEmail.includes("@")) {
      setMessage("Please enter a valid email address.");
      return;
    }

    if (password.length < 6) {
      setMessage("Password must be at least 6 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match.");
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

  const handleLogin = () => {
    router.replace("/(tabs)/home");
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

            <AuthInput
              label="Confirm Password"
              placeholder="Confirm your password"
              value={confirmPassword}
              onChangeText={(value) => {
                setConfirmPassword(value);
                setMessage("");
              }}
              secureTextEntry={!showPassword}
              autoCapitalize="none"
            />

            <CustomButton
              title={isSubmitting ? "Creating account..." : "Register"}
              onPress={() => void handleRegister()}
              disabled={isSubmitting}
              style={{ backgroundColor: colors.primary }}
              textStyle={{ color: colors.onPrimary }}
            />

            {message !== "" && (
              <Text
                accessibilityRole="alert"
                style={[authStyles.message, { color: colors.danger }]}
              >
                {message}
              </Text>
            )}

            <View style={authStyles.footerContainer}>
              <Text style={{ color: colors.mutedText }}>
                Already have an account?
              </Text>

              <Pressable onPress={handleLogin}>
                <Text style={authStyles.footerLink}>
                  {" "}Login
                </Text>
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

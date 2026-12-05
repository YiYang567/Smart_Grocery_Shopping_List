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
import { useTheme } from "../context/themeContext";
import AuthInput from "../components/AuthInput";
import CustomButton from "../components/CustomButton";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { colors } = useTheme();
  const { signUp } = useAuth();
  const { register } = useAuth();
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleRegister = async async () => {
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

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setMessage("Please enter a valid email address.");
      return;
    }

    if (password.length < 8) {
      setMessage("Password must be at least 8 characters.");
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
      style={[styles.container, { backgroundColor: colors.background }]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.content}>
          <Text style={styles.logo}>🛒</Text>

          <Text style={[styles.title, { color: colors.text }]}>
            Create Account
          </Text>

          <Text style={[styles.subtitle, { color: colors.mutedText }]}>
            Join us and start shopping!
          </Text>

          <View style={styles.form}>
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

            <View style={styles.passwordSection}>
              <AuthInput
                label="Password"
                placeholder="At least 8 characters"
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
                style={styles.showPasswordButton}
                onPress={() => setShowPassword(!showPassword)}
              >
                <Text style={styles.showPasswordText}>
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
              style={styles.registerButton}
            />

            {message !== "" && (
              <Text
                accessibilityRole="alert"
                style={[styles.message, { color: colors.danger }]}
              >
                {message}
              </Text>
            )}

            <View style={styles.loginContainer}>
              <Text style={{ color: colors.mutedText }}>
                Already have an account?
              </Text>

              <Pressable onPress={handleLogin}>
                <Text style={styles.loginText}> Login</Text>
              </Pressable>
            </View>
          </View>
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

  subtitle: {
    fontSize: 16,
    textAlign: "center",
    marginBottom: 30,
  },

  form: {
    width: "100%",
  },

  passwordSection: {
    position: "relative",
  },

  passwordInputContainer: {
    marginBottom: 18,
  },

  showPasswordButton: {
    position: "absolute",
    right: 14,
    top: 38,
    zIndex: 1,
  },

  showPasswordText: {
    color: "#4A90E2",
    fontWeight: "600",
  },

  registerButton: {
    backgroundColor: "#4A90E2",
    marginTop: 8,
  },

  message: {
    fontSize: 14,
    textAlign: "center",
    marginTop: 16,
  },

  loginContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 25,
  },

  loginText: {
    color: "#4A90E2",
    fontWeight: "bold",
  },
});

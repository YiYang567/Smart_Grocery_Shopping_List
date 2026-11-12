
import { useState } from "react";
import { useRouter } from "expo-router";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { useTheme } from "../context/themeContext";

export default function Login() {
  const { colors } = useTheme();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState("");

  const handleLogin = () => {
    setMessage("");

    if (!email.trim() || !password.trim()) {
      setMessage("Please enter your email and password.");
      return;
    }

    if (!email.includes("@")) {
      setMessage("Please enter a valid email address.");
      return;
    }

    setMessage(
      "Login function will be connected to the backend later."
    );
  };

  const handleRegister = () => {
    router.push("/register");
  };

  return (
    <KeyboardAvoidingView
      style={[
        styles.container,
        { backgroundColor: colors.background },
      ]}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.content}>
          <Text style={styles.logo}>🛒</Text>

          <Text style={[styles.title, { color: colors.text }]}>
            Welcome Back!
          </Text>

          <Text style={[styles.subtitle, { color: colors.mutedText }]}>
            Sign in to your account
          </Text>

          <View style={styles.form}>
            <Text style={[styles.label, { color: colors.text }]}>
              Email
            </Text>

            <TextInput
              style={[
                styles.input,
                {
                  color: colors.text,
                  borderColor: colors.mutedText,
                },
              ]}
              placeholder="Enter your email"
              placeholderTextColor={colors.mutedText}
              value={email}
              onChangeText={(value) => {
                setEmail(value);
                setMessage("");
              }}
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />

            <Text style={[styles.label, { color: colors.text }]}>
              Password
            </Text>

            <View
              style={[
                styles.passwordContainer,
                { borderColor: colors.mutedText },
              ]}
            >
              <TextInput
                style={[
                  styles.passwordInput,
                  { color: colors.text },
                ]}
                placeholder="Enter your password"
                placeholderTextColor={colors.mutedText}
                value={password}
                onChangeText={(value) => {
                  setPassword(value);
                  setMessage("");
                }}
                secureTextEntry={!showPassword}
                autoCapitalize="none"
              />

              <Pressable
                onPress={() => setShowPassword(!showPassword)}
              >
                <Text style={styles.showPasswordText}>
                  {showPassword ? "Hide" : "Show"}
                </Text>
              </Pressable>
            </View>

            <Pressable
              style={styles.loginButton}
              onPress={handleLogin}
            >
              <Text style={styles.loginButtonText}>
                Login
              </Text>
            </Pressable>

            {message !== "" && (
              <Text style={styles.message}>
                {message}
              </Text>
            )}

            <View style={styles.registerContainer}>
              <Text style={{ color: colors.mutedText }}>
                Don't have an account?
              </Text>

              <Pressable onPress={handleRegister}>
                <Text style={styles.registerText}>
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
    marginBottom: 35,
  },

  form: {
    width: "100%",
  },

  label: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },

  input: {
    height: 50,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 14,
    marginBottom: 22,
    fontSize: 16,
  },

  passwordContainer: {
    height: 50,
    borderWidth: 1,
    borderRadius: 8,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    marginBottom: 25,
  },

  passwordInput: {
    flex: 1,
    fontSize: 16,
    height: "100%",
  },

  showPasswordText: {
    color: "#4A90E2",
    fontWeight: "600",
    marginLeft: 10,
  },

  loginButton: {
    backgroundColor: "#4A90E2",
    height: 50,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },

  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontWeight: "bold",
  },

  message: {
    color: "#4A90E2",
    fontSize: 14,
    textAlign: "center",
    marginTop: 16,
  },

  registerContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 25,
  },

  registerText: {
    color: "#4A90E2",
    fontWeight: "bold",
  },
});

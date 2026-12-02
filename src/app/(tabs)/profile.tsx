import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  Alert,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import ProfileHeader from "../../components/ProfileHeader";
import { useAuth } from "../../context/authContext";
import { useState } from "react";

import { ScrollView, StyleSheet, Text, View } from "react-native";
import CustomButton from "../../components/CustomButton";
import { useAuth } from "../../context/AuthContext";
import { useTheme } from "../../context/themeContext";

export default function Profile() {
  const { colors } = useTheme();
  const { user, loading, logout } = useAuth();
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleLogout = async () => {
    setMessage("");
    setIsSubmitting(true);

    try {
      await logout();
    } catch (error: unknown) {
      setMessage(
        error instanceof Error
          ? error.message
          : "Could not log out. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <View
        style={[styles.centeredContainer, { backgroundColor: colors.background }]}
      >
        <Text style={{ color: colors.text }}>Loading profile...</Text>
      </View>
    );
  }

  if (!user) {
    return (
      <View
        style={[
          styles.centeredContainer,
          { backgroundColor: colors.background },
        ]}
      >
        <Text style={[styles.subtitle, { color: colors.mutedText }]}>
          Sign in from Home to view your profile.
        </Text>
      </View>
    );
  }
  const { user, isLoading, updateProfile, signOut } = useAuth();
  const router = useRouter();

  const [name, setName] = useState("");
  const [bio, setBio] = useState("");
  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutMessage, setLogoutMessage] = useState("");

  useEffect(() => {
    if (user) {
      setName(user.displayName);
      setBio(user.bio ?? "");
    }
  }, [user]);

  const initials =
    user.displayName
      .trim()
      .split(/\s+/)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "?";

  return (
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={styles.profileContent}
    >
      <Text style={[styles.title, { color: colors.text }]}>My Profile</Text>

      <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
        <Text style={[styles.avatarText, { color: colors.onPrimary }]}>
          {initials}
        </Text>
      </View>
      <View style={styles.content}>
        <ProfileHeader
          name={name}
          initials={initials}
          textColor={colors.text}
        />

      <Text style={[styles.label, { color: colors.mutedText }]}>Name</Text>
      <Text style={[styles.value, { color: colors.text }]}>
        {user.displayName}
      </Text>

      <Text style={[styles.label, { color: colors.mutedText }]}>Email</Text>
      <Text style={[styles.value, { color: colors.text }]}>{user.email}</Text>

      <CustomButton
        title={isSubmitting ? "Logging out..." : "Log Out"}
        onPress={() => void handleLogout()}
        disabled={isSubmitting}
        style={[styles.button, { backgroundColor: colors.danger }]}
        textStyle={[styles.buttonText, { color: colors.onPrimary }]}
      />

      {message ? (
        <Text
          accessibilityRole="alert"
          style={[styles.message, { color: colors.danger }]}
        >
          {message}
        </Text>
      ) : null}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  centeredContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  profileContent: {
    flexGrow: 1,
    padding: 24,
    alignItems: "center",
  },
  title: {
    width: "100%",
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 24,
  },
  avatarText: {
    fontSize: 28,
    fontWeight: "bold",
  },

  label: {
    width: "100%",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
  },
  value: {
    width: "100%",
    fontSize: 17,
    marginBottom: 20,
  },
  button: {
    minHeight: 50,
    borderRadius: 10,
    marginTop: 8,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: "600",
  },
  message: {
    marginTop: 16,
    textAlign: "center",
  },
});

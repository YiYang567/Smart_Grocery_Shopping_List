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
<<<<<<< HEAD
import { useState } from "react";

import { ScrollView, StyleSheet, Text, View } from "react-native";
import CustomButton from "../../components/CustomButton";
import { useAuth } from "../../context/AuthContext";
=======
>>>>>>> 80ff63f4fe2de931ee7e95fb191d73abdeb0dea3
import { useTheme } from "../../context/themeContext";

export default function Profile() {
  const { colors } = useTheme();
<<<<<<< HEAD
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

=======
  const { user, isLoading, updateProfile, signOut } = useAuth();
  const router = useRouter();

>>>>>>> 80ff63f4fe2de931ee7e95fb191d73abdeb0dea3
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
<<<<<<< HEAD
    user.displayName
=======
    name
>>>>>>> 80ff63f4fe2de931ee7e95fb191d73abdeb0dea3
      .trim()
      .split(/\s+/)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "?";

<<<<<<< HEAD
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
=======
  const handleSave = async () => {
    if (!name.trim()) {
      Alert.alert("Error", "Name cannot be empty.");
      return;
    }

    try {
      setIsSaving(true);

      await updateProfile(name.trim(), bio.trim() || null);

      setIsEditing(false);
      Alert.alert("Success", "Profile updated!");
    } catch (error) {
      Alert.alert(
        "Error",
        error instanceof Error ? error.message : "Could not update profile.",
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleEdit = () => {
    setName(user?.displayName ?? "");
    setBio(user?.bio ?? "");
    setIsEditing(true);
  };

  const handleCancel = () => {
    setName(user?.displayName ?? "");
    setBio(user?.bio ?? "");
    setIsEditing(false);
  };

  const handleLogout = async () => {
    try {
      setLogoutMessage("");
      setIsLoggingOut(true);

      await signOut();

      router.replace("/login");
    } catch (error) {
      setLogoutMessage(
        error instanceof Error
          ? error.message
          : "Could not log out. Please try again.",
      );
    } finally {
      setIsLoggingOut(false);
    }
  };

  if (isLoading) {
    return (
      <View
        style={[
          styles.container,
          styles.centered,
          { backgroundColor: colors.background },
        ]}
      >
        <Text style={{ color: colors.text }}>Loading profile...</Text>
      </View>
    );
  }

  if (!user) {
    return (
      <View
        style={[
          styles.container,
          styles.centered,
          { backgroundColor: colors.background },
        ]}
      >
        <Text style={{ color: colors.text }}>
          Please log in to view your profile.
        </Text>

        <Pressable
          style={styles.button}
          onPress={() => router.replace("/login")}
        >
          <Text style={styles.buttonText}>Go to Login</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      contentContainerStyle={styles.scrollContent}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.content}>
        <ProfileHeader
          name={name}
          initials={initials}
          textColor={colors.text}
        />

        <Text style={[styles.label, { color: colors.text }]}>Name</Text>

        <TextInput
          style={[
            styles.input,
            {
              color: colors.text,
              borderColor: colors.mutedText,
              opacity: isEditing ? 1 : 0.7,
            },
          ]}
          value={name}
          onChangeText={setName}
          editable={isEditing && !isSaving}
          placeholder="Enter your name"
        />

        <Text style={[styles.label, { color: colors.text }]}>Email</Text>

        <TextInput
          style={[
            styles.input,
            {
              color: colors.text,
              borderColor: colors.mutedText,
              opacity: 0.7,
            },
          ]}
          value={user.email}
          editable={false}
        />

        <Text style={[styles.label, { color: colors.text }]}>Bio</Text>

        <TextInput
          style={[
            styles.input,
            styles.bioInput,
            {
              color: colors.text,
              borderColor: colors.mutedText,
              opacity: isEditing ? 1 : 0.7,
            },
          ]}
          value={bio}
          onChangeText={setBio}
          editable={isEditing && !isSaving}
          placeholder="Tell us about yourself"
          multiline
        />

        {isEditing ? (
          <View>
            <Pressable
              style={styles.button}
              onPress={handleSave}
              disabled={isSaving}
            >
              <Text style={styles.buttonText}>
                {isSaving ? "Saving..." : "Save Changes"}
              </Text>
            </Pressable>

            <Pressable
              style={styles.cancelButton}
              onPress={handleCancel}
              disabled={isSaving}
            >
              <Text style={styles.cancelText}>Cancel</Text>
            </Pressable>
          </View>
        ) : (
          <Pressable style={styles.button} onPress={handleEdit}>
            <Text style={styles.buttonText}>Edit Profile</Text>
          </Pressable>
        )}

        <Pressable
          style={[styles.logoutButton, { opacity: isLoggingOut ? 0.5 : 1 }]}
          onPress={handleLogout}
          disabled={isLoggingOut}
        >
          <Text style={styles.logoutText}>
            {isLoggingOut ? "Logging out..." : "Log Out"}
          </Text>
        </Pressable>

        {logoutMessage !== "" && (
          <Text style={styles.logoutError}>{logoutMessage}</Text>
        )}
      </View>
>>>>>>> 80ff63f4fe2de931ee7e95fb191d73abdeb0dea3
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  centeredContainer: {
    flex: 1,
<<<<<<< HEAD
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  profileContent: {
    flexGrow: 1,
=======
  },

  scrollContent: {
>>>>>>> 80ff63f4fe2de931ee7e95fb191d73abdeb0dea3
    padding: 24,
    alignItems: "center",
    paddingBottom: 50,
  },

  centered: {
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
<<<<<<< HEAD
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
=======

  content: {
    width: "100%",
    maxWidth: 500,
>>>>>>> 80ff63f4fe2de931ee7e95fb191d73abdeb0dea3
  },

  label: {
    width: "100%",
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
  },
  value: {
    width: "100%",
<<<<<<< HEAD
    fontSize: 17,
    marginBottom: 20,
  },
=======
    minHeight: 48,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 20,
  },

  bioInput: {
    minHeight: 80,
    paddingTop: 12,
    textAlignVertical: "top",
  },

>>>>>>> 80ff63f4fe2de931ee7e95fb191d73abdeb0dea3
  button: {
    minHeight: 50,
    borderRadius: 10,
    marginTop: 8,
  },
  buttonText: {
<<<<<<< HEAD
    fontSize: 16,
    fontWeight: "600",
  },
  message: {
    marginTop: 16,
    textAlign: "center",
=======
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  cancelButton: {
    marginTop: 12,
    padding: 12,
    alignItems: "center",
  },

  cancelText: {
    color: "#4A90E2",
    fontSize: 15,
    fontWeight: "600",
  },

  logoutButton: {
    marginTop: 24,
    marginBottom: 20,
    padding: 14,
    alignItems: "center",
  },

  logoutText: {
    color: "#E53935",
    fontSize: 16,
    fontWeight: "600",
  },

  logoutError: {
    color: "#E53935",
    fontSize: 14,
    textAlign: "center",
    marginTop: 10,
>>>>>>> 80ff63f4fe2de931ee7e95fb191d73abdeb0dea3
  },
});

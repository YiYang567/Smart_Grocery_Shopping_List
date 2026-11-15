
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";

import { useTheme } from "../../context/themeContext";


export default function Profile() {
  const { t } = useTranslation();
  const { colors } = useTheme();

  const [name, setName] = useState("Test User");
  const [email, setEmail] = useState("test@example.com");
  const [isEditing, setIsEditing] = useState(false);

  const initials =
    name.trim()
      .split(/\s+/)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "?";

  const handleSave = () => {
    setIsEditing(false);
    Alert.alert("Success", "Profile updated!");
  };

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.background },
      ]}
    >
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>
          My Profile
        </Text>

        <View style={styles.avatar}>
          <Text style={styles.avatarText}>{initials}</Text>
        </View>

        <Text style={[styles.label, { color: colors.text }]}>
          Name
        </Text>

        <TextInput
          style={[
            styles.input,
            {
              color: colors.text,
              borderColor: colors.mutedText,
            },
          ]}
          value={name}
          onChangeText={setName}
          editable={isEditing}
          placeholder="Enter your name"
        />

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
          value={email}
          onChangeText={setEmail}
          editable={isEditing}
          keyboardType="email-address"
          autoCapitalize="none"
          placeholder="Enter your email"
        />

        {isEditing ? (
          <Pressable
            style={styles.button}
            onPress={handleSave}
          >
            <Text style={styles.buttonText}>Save Changes</Text>
          </Pressable>
        ) : (
          <Pressable
            style={styles.button}
            onPress={() => setIsEditing(true)}
          >
            <Text style={styles.buttonText}>Edit Profile</Text>
          </Pressable>
        )}

        <Pressable
          style={styles.logoutButton}
          onPress={() =>
            Alert.alert(
              "Logout",
              "Logout functionality will be added later."
            )
          }
        >
          <Text style={styles.logoutText}>Log Out</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    alignItems: "center",
  },

  content: {
    width: "100%",
    maxWidth: 500,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginTop: 30,
    marginBottom: 30,
    textAlign: "center",
  },

  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#4A90E2",
    alignItems: "center",
    justifyContent: "center",
    alignSelf: "center",
    marginBottom: 30,
  },

  avatarText: {
    color: "#FFFFFF",
    fontSize: 28,
    fontWeight: "bold",
  },

  label: {
    width: "100%",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },

  input: {
    width: "100%",
    height: 48,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    marginBottom: 20,
  },

  button: {
    width: "100%",
    backgroundColor: "#4A90E2",
    padding: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "bold",
  },

  logoutButton: {
    marginTop: 24,
    padding: 12,
    alignItems: "center",
  },

  logoutText: {
    color: "#E53935",
    fontSize: 16,
    fontWeight: "600",
  },
});

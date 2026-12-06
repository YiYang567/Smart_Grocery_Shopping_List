import { useEffect, useState } from "react";
import {
  Alert,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { File, Paths } from "expo-file-system";
import { useTranslation } from "react-i18next";

import CustomButton from "../../components/CustomButton";
import ProfileImage from "../../components/ProfileImage";
import { Icon } from "../../components/icon";
import { useAuth } from "../../context/authContext";
import { useTheme } from "../../context/themeContext";
import { sharedStyles } from "../../styles/sharedStyles";

const profileImageKey = (userId: string) => `@group-8/profile-image/${userId}`;
type EditableProfileField = "displayName" | "email";

export default function Profile() {
  const { t, i18n } = useTranslation();
  const { colors, scheme, toggleTheme } = useTheme();
  const { user, loading, logout, updateProfile } = useAuth();
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [editingField, setEditingField] =
    useState<EditableProfileField | null>(null);
  const [editValue, setEditValue] = useState("");
  const [editError, setEditError] = useState("");
  const [isProfileSaving, setIsProfileSaving] = useState(false);
  const userId = user?.id;
  const avatarUrl = user?.avatarUrl;
  const currentLanguage = (
    i18n.resolvedLanguage ?? i18n.language
  ).toLowerCase();
  const languageLabel = currentLanguage.startsWith("fi")
    ? t("settings.finnish")
    : t("settings.english");

  useEffect(() => {
    let isActive = true;

    if (!userId) {
      setImageUri(null);
      return () => {
        isActive = false;
      };
    }

    AsyncStorage.getItem(profileImageKey(userId))
      .then((savedUri) => {
        if (isActive) {
          setImageUri(savedUri === null ? avatarUrl ?? null : savedUri || null);
        }
      })
      .catch((error: unknown) => {
        if (isActive) {
          setMessage(
            error instanceof Error
              ? error.message
              : "Could not load your profile picture.",
          );
        }
      });

    return () => {
      isActive = false;
    };
  }, [userId, avatarUrl]);

  const handleImageSelected = async (uri: string | null) => {
    if (!user) return;

    const previousUri = imageUri;
    let savedUri: string | null = null;

    if (uri) {
      const sourceFile = new File(uri);
      const fileExtension =
        sourceFile.type?.split("/")[1]?.replace(/[^a-zA-Z0-9]/g, "") || "jpg";
      const savedFile = new File(
        Paths.document,
        `profile-${user.id}-${Date.now()}.${fileExtension}`,
      );
      await sourceFile.copy(savedFile);
      savedUri = savedFile.uri;
    }

    await AsyncStorage.setItem(profileImageKey(user.id), savedUri ?? "");
    setImageUri(savedUri);

    if (
      previousUri &&
      previousUri.startsWith(Paths.document.uri) &&
      previousUri !== savedUri
    ) {
      const previousFile = new File(previousUri);
      if (previousFile.exists) {
        await previousFile.delete();
      }
    }
  };

  const openProfileEditor = (field: EditableProfileField) => {
    if (!user) return;

    setEditingField(field);
    setEditValue(field === "displayName" ? user.displayName : user.email);
    setEditError("");
  };

  const handleProfileSave = async () => {
    if (!user || !editingField || isProfileSaving) return;

    const value =
      editingField === "email"
        ? editValue.trim().toLowerCase()
        : editValue.trim();

    if (!value) {
      setEditError(
        editingField === "email"
          ? t("profile.emailRequired")
          : t("profile.nameRequired"),
      );
      return;
    }

    if (editingField === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setEditError(t("profile.invalidEmail"));
      return;
    }

    if (
      editingField === "displayName" &&
      (value.length < 1 || value.length > 100)
    ) {
      setEditError(t("profile.invalidName"));
      return;
    }

    const changes =
      editingField === "displayName"
        ? { displayName: value }
        : { email: value };

    const currentValue =
      editingField === "displayName" ? user.displayName : user.email;
    if (value === currentValue) {
      setEditingField(null);
      return;
    }

    setEditError("");
    setIsProfileSaving(true);
    try {
      await updateProfile(changes);
      setEditingField(null);
      setMessage(
        editingField === "email"
          ? t("profile.emailUpdated")
          : t("profile.nameUpdated"),
      );
    } catch (error: unknown) {
      setEditError(
        error instanceof Error ? error.message : t("profile.updateFailed"),
      );
    } finally {
      setIsProfileSaving(false);
    }
  };

  const handleLanguageChange = async (language: "en" | "fi") => {
    setMessage("");
    try {
      await i18n.changeLanguage(language);
    } catch (error: unknown) {
      setMessage(
        error instanceof Error ? error.message : "Could not change language.",
      );
    }
  };

  const showLanguageOptions = () => {
    Alert.alert(t("settings.language"), undefined, [
      {
        text: t("settings.english"),
        onPress: () => void handleLanguageChange("en"),
      },
      {
        text: t("settings.finnish"),
        onPress: () => void handleLanguageChange("fi"),
      },
      { text: t("common.cancel"), style: "cancel" },
    ]);
  };

  const showAppearanceOptions = () => {
    const changeAppearance = (appearance: "light" | "dark") => {
      if (scheme !== appearance) {
        toggleTheme();
      }
    };

    Alert.alert(t("settings.appearance"), undefined, [
      {
        text: t("settings.lightMode"),
        onPress: () => changeAppearance("light"),
      },
      {
        text: t("settings.darkMode"),
        onPress: () => changeAppearance("dark"),
      },
      { text: t("common.cancel"), style: "cancel" },
    ]);
  };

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
        style={[
          styles.centeredContainer,
          { backgroundColor: colors.background },
        ]}
      >
        <Text style={{ color: colors.text }}>{t("profile.loading")}</Text>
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
          {t("profile.signIn")}
        </Text>
      </View>
    );
  }

  const initials =
    user.displayName
      .trim()
      .split(/\s+/)
      .map((part) => part[0])
      .join("")
      .slice(0, 2)
      .toUpperCase() || "?";

  return (
    <>
    <ScrollView
      style={{ backgroundColor: colors.background }}
      contentContainerStyle={styles.profileContent}
    >
      <Text style={[styles.title, { color: colors.text }]}>
        {t("profile.title")}
      </Text>

      <ProfileImage
        imageUri={imageUri}
        initials={initials}
        onImageSelected={handleImageSelected}
      />

      <View
        style={[
          styles.settingsCard,
          { backgroundColor: colors.card, borderColor: colors.border },
        ]}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${t("profile.name")}, ${user.displayName}`}
          accessibilityHint={t("profile.editName")}
          onPress={() => openProfileEditor("displayName")}
          style={[
            styles.settingRow,
            styles.settingRowBorder,
            { borderBottomColor: colors.border },
          ]}
        >
          <Icon name="person" size={24} color={colors.primary} />
          <View style={styles.settingText}>
            <Text style={[styles.settingTitle, { color: colors.text }]}>
              {t("profile.name")}
            </Text>
            <Text style={[styles.settingValue, { color: colors.mutedText }]}>
              {user.displayName}
            </Text>
          </View>
          <Text style={[styles.chevron, { color: colors.mutedText }]}>›</Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${t("profile.email")}, ${user.email}`}
          accessibilityHint={t("profile.editEmail")}
          onPress={() => openProfileEditor("email")}
          style={[
            styles.settingRow,
            styles.settingRowBorder,
            { borderBottomColor: colors.border },
          ]}
        >
          <Icon name="email" size={24} color={colors.primary} />
          <View style={styles.settingText}>
            <Text style={[styles.settingTitle, { color: colors.text }]}>
              {t("profile.email")}
            </Text>
            <Text style={[styles.settingValue, { color: colors.mutedText }]}>
              {user.email}
            </Text>
          </View>
          <Text style={[styles.chevron, { color: colors.mutedText }]}>›</Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${t("settings.language")}, ${languageLabel}`}
          onPress={showLanguageOptions}
          style={[
            styles.settingRow,
            styles.settingRowBorder,
            { borderBottomColor: colors.border },
          ]}
        >
          <Icon name="globe" size={24} color={colors.primary} />
          <View style={styles.settingText}>
            <Text style={[styles.settingTitle, { color: colors.text }]}>
              {t("settings.language")}
            </Text>
            <Text style={[styles.settingValue, { color: colors.mutedText }]}>
              {languageLabel}
            </Text>
          </View>
          <Text style={[styles.chevron, { color: colors.mutedText }]}>›</Text>
        </Pressable>

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={`${t("settings.appearance")}, ${t(`settings.${scheme}Mode`)}`}
          onPress={showAppearanceOptions}
          style={styles.settingRow}
        >
          <Icon
            name={scheme === "dark" ? "moon" : "sun"}
            size={24}
            color={colors.primary}
          />
          <View style={styles.settingText}>
            <Text style={[styles.settingTitle, { color: colors.text }]}>
              {t("settings.appearance")}
            </Text>
            <Text style={[styles.settingValue, { color: colors.mutedText }]}>
              {t(`settings.${scheme}Mode`)}
            </Text>
          </View>
          <Text style={[styles.chevron, { color: colors.mutedText }]}>›</Text>
        </Pressable>
      </View>

      <CustomButton
        title={
          isSubmitting ? t("profile.loggingOut") : t("profile.logout")
        }
        onPress={() => void handleLogout()}
        disabled={isSubmitting}
        style={[styles.button, { backgroundColor: colors.danger }]}
        textStyle={[sharedStyles.buttonText, { color: colors.onPrimary }]}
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
    <Modal
      visible={editingField !== null}
      transparent
      animationType="fade"
      onRequestClose={() => {
        if (!isProfileSaving) setEditingField(null);
      }}
    >
      <View style={styles.modalOverlay}>
        <View
          style={[
            styles.modalContent,
            { backgroundColor: colors.card, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.modalTitle, { color: colors.text }]}>
            {editingField === "displayName"
              ? t("profile.editName")
              : t("profile.editEmail")}
          </Text>
          <TextInput
            accessibilityLabel={
              editingField === "displayName"
                ? t("profile.name")
                : t("profile.email")
            }
            autoCapitalize={editingField === "email" ? "none" : "words"}
            autoCorrect={editingField !== "email"}
            editable={!isProfileSaving}
            keyboardType={
              editingField === "email" ? "email-address" : "default"
            }
            maxLength={editingField === "email" ? 254 : 100}
            onChangeText={setEditValue}
            value={editValue}
            style={[
              styles.editInput,
              {
                backgroundColor: colors.background,
                borderColor: colors.border,
                color: colors.text,
              },
            ]}
          />
          {editingField === "email" ? (
            <Text style={[styles.modalHint, { color: colors.mutedText }]}>
              {t("profile.emailHint")}
            </Text>
          ) : null}
          {editError ? (
            <Text
              accessibilityRole="alert"
              style={[styles.modalError, { color: colors.danger }]}
            >
              {editError}
            </Text>
          ) : null}
          <View style={styles.modalActions}>
            <Pressable
              accessibilityRole="button"
              disabled={isProfileSaving}
              onPress={() => setEditingField(null)}
              style={[
                styles.modalAction,
                styles.modalCancel,
                { borderColor: colors.border },
              ]}
            >
              <Text style={[styles.modalActionText, { color: colors.text }]}>
                {t("common.cancel")}
              </Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              disabled={isProfileSaving}
              onPress={() => void handleProfileSave()}
              style={[
                styles.modalAction,
                { backgroundColor: colors.primary },
              ]}
            >
              <Text
                style={[styles.modalActionText, { color: colors.onPrimary }]}
              >
                {isProfileSaving ? t("common.saving") : t("common.save")}
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </Modal>
    </>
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
  settingsCard: {
    width: "100%",
    borderWidth: 1,
    borderRadius: 12,
    overflow: "hidden",
    marginBottom: 20,
  },
  settingRow: {
    minHeight: 66,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    gap: 14,
  },
  settingRowBorder: {
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 15,
    fontWeight: "600",
  },
  settingValue: {
    fontSize: 14,
    marginTop: 2,
  },
  chevron: {
    fontSize: 24,
  },
  modalOverlay: {
    flex: 1,
    justifyContent: "center",
    padding: 24,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  modalContent: {
    width: "100%",
    maxWidth: 420,
    alignSelf: "center",
    borderWidth: 1,
    borderRadius: 16,
    padding: 20,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
  },
  editInput: {
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    marginTop: 16,
  },
  modalHint: {
    fontSize: 13,
    marginTop: 8,
  },
  modalError: {
    fontSize: 14,
    marginTop: 12,
  },
  modalActions: {
    flexDirection: "row",
    justifyContent: "flex-end",
    gap: 12,
    marginTop: 20,
  },
  modalAction: {
    minWidth: 90,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 11,
    paddingHorizontal: 16,
    borderRadius: 8,
  },
  modalCancel: {
    borderWidth: 1,
  },
  modalActionText: {
    fontSize: 15,
    fontWeight: "600",
  },
  button: {
    minHeight: 50,
    borderRadius: 10,
    marginTop: 8,
  },
  message: {
    marginTop: 16,
    textAlign: "center",
  },
});
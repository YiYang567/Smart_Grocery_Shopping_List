
import { useState } from "react";
import {
  View,
  Image,
  Text,
  Pressable,
  StyleSheet,
  Alert,
} from "react-native";

import * as ImagePicker from "expo-image-picker";

import { useTheme } from "../context/themeContext";

interface ProfileImageProps {
  imageUri?: string | null;
  initials: string;
  onImageSelected: (uri: string | null) => void | Promise<void>;
}

export default function ProfileImage({
  imageUri,
  initials,
  onImageSelected,
}: ProfileImageProps) {
  const { colors } = useTheme();
  const [isLoading, setIsLoading] = useState(false);

  const pickImage = async () => {
    try {
      setIsLoading(true);

      const permission =
        await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          "Photo permission needed",
          permission.canAskAgain
            ? "Allow photo access to choose a profile picture."
            : "Enable photo access in your device settings to choose a profile picture.",
        );
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        await onImageSelected(result.assets[0].uri);
      }
    } catch (error: unknown) {
      Alert.alert(
        "Error",
        error instanceof Error ? error.message : "Unable to select your image.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const removeImage = async () => {
    try {
      setIsLoading(true);
      await onImageSelected(null);
    } catch (error: unknown) {
      Alert.alert(
        "Error",
        error instanceof Error ? error.message : "Unable to remove your image.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleOptions = () => {
    Alert.alert("Profile Picture", "Choose an option", [
      {
        text: "Choose from Gallery",
        onPress: () => void pickImage(),
      },
      ...(imageUri
        ? [
            {
              text: "Remove Picture",
              style: "destructive" as const,
              onPress: () => void removeImage(),
            },
          ]
        : []),
      {
        text: "Cancel",
        style: "cancel",
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <Pressable
        onPress={handleOptions}
        disabled={isLoading}
        accessibilityRole="button"
        accessibilityLabel="Change profile picture"
      >
        {imageUri ? (
          <Image source={{ uri: imageUri }} style={styles.avatar} />
        ) : (
          <View
            style={[
              styles.avatar,
              styles.placeholder,
              { backgroundColor: colors.primary },
            ]}
          >
            <Text style={[styles.initials, { color: colors.onPrimary }]}>
              {initials}
            </Text>
          </View>
        )}

        <View style={[styles.editIcon, { backgroundColor: colors.primary }]}>
          <Text style={[styles.editIconText, { color: colors.onPrimary }]}>
            Edit
          </Text>
        </View>
      </Pressable>

      <Text style={{ color: colors.mutedText, marginTop: 10 }}>
        {isLoading ? "Loading..." : "Tap to change profile picture"}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    marginVertical: 24,
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
  },
  placeholder: {
    alignItems: "center",
    justifyContent: "center",
  },
  initials: {
    fontSize: 30,
    fontWeight: "bold",
  },
  editIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#FFFFFF",
  },
  editIconText: {
    fontSize: 10,
    fontWeight: "bold",
  },
});

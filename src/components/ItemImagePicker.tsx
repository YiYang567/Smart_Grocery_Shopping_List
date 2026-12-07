import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import {
  Image,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
  type ImageSourcePropType,
} from "react-native";

import AppImage from "./AppImage";
import { useTheme } from "../context/themeContext";

type ItemImagePickerProps = {
  title: string;
  image?: ImageSourcePropType;
  onImageSelected?: (imageUri: string) => void;
  allowImageChange?: boolean;
  size?: number;
};

export default function ItemImagePicker({
  title,
  image,
  onImageSelected,
  allowImageChange = true,
  size = 56,
}: ItemImagePickerProps) {
  const { colors } = useTheme();
  const [isPreviewVisible, setIsPreviewVisible] = useState(false);
  const [showImageOptions, setShowImageOptions] = useState(false);
  const [imageError, setImageError] = useState("");
  const canChangeImage = allowImageChange && onImageSelected !== undefined;

  const closePreview = () => {
    setIsPreviewVisible(false);
    setShowImageOptions(false);
    setImageError("");
  };

  const chooseImage = async (source: "camera" | "gallery") => {
    setImageError("");

    try {
      const permission =
        source === "camera"
          ? await ImagePicker.requestCameraPermissionsAsync()
          : await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        setImageError(
          source === "camera"
            ? "Camera permission is required to take a photo."
            : "Photo library permission is required to select an image.",
        );
        return;
      }

      const result =
        source === "camera"
          ? await ImagePicker.launchCameraAsync({
              allowsEditing: true,
              aspect: [1, 1],
              quality: 0.8,
            })
          : await ImagePicker.launchImageLibraryAsync({
              mediaTypes: ["images"],
              allowsEditing: true,
              aspect: [1, 1],
              quality: 0.8,
            });

      if (result.canceled) {
        setShowImageOptions(false);
        return;
      }

      const imageUri = result.assets[0]?.uri;
      if (!imageUri) {
        throw new Error("The selected image could not be loaded.");
      }

      onImageSelected?.(imageUri);
      setShowImageOptions(false);
    } catch (pickerError) {
      setImageError(
        pickerError instanceof Error
          ? pickerError.message
          : "Unable to select an image.",
      );
    }
  };

  return (
    <>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Preview ${title} image`}
        onPress={() => {
          setIsPreviewVisible(true);
          setShowImageOptions(false);
          setImageError("");
        }}
        style={[
          styles.thumbnail,
          {
            width: size,
            height: size,
            backgroundColor: colors.background,
            borderColor: colors.border,
          },
        ]}
      >
        {image ? (
          <AppImage
            source={image}
            width={size}
            height={size}
            borderRadius={10}
          />
        ) : (
          <Text style={[styles.thumbnailPlaceholder, { color: colors.mutedText }]}>
            +
          </Text>
        )}
      </Pressable>

      <Modal
        animationType="fade"
        onRequestClose={closePreview}
        transparent
        visible={isPreviewVisible}
      >
        <View style={styles.modalOverlay}>
          <Pressable
            accessibilityLabel="Close image preview"
            accessibilityRole="button"
            onPress={closePreview}
            style={styles.modalBackdrop}
          />
          <View style={[styles.previewCard, { backgroundColor: colors.card }]}>
            <View style={styles.previewHeader}>
              <Text style={[styles.previewTitle, { color: colors.text }]}>
                {title}
              </Text>
              <View style={styles.previewActions}>
                {canChangeImage ? (
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Image options"
                    accessibilityState={{ expanded: showImageOptions }}
                    onPress={() => setShowImageOptions((visible) => !visible)}
                    style={styles.previewIconButton}
                  >
                    <Text style={[styles.previewIcon, { color: colors.text }]}>
                      ⋯
                    </Text>
                  </Pressable>
                ) : null}
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Close image preview"
                  onPress={closePreview}
                  style={styles.previewIconButton}
                >
                  <Text style={[styles.previewIcon, { color: colors.text }]}>
                    ×
                  </Text>
                </Pressable>
              </View>
            </View>

            {image ? (
              <Image
                source={image}
                resizeMode="cover"
                style={styles.previewImage}
              />
            ) : (
              <View
                style={[
                  styles.emptyPreview,
                  { backgroundColor: colors.background },
                ]}
              >
                <Text style={{ color: colors.mutedText }}>No image selected</Text>
              </View>
            )}

            {canChangeImage && showImageOptions ? (
              <View style={styles.imageOptions}>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => void chooseImage("camera")}
                  style={[
                    styles.imageOption,
                    { backgroundColor: colors.background },
                  ]}
                >
                  <Text style={{ color: colors.text }}>Take Photo</Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => void chooseImage("gallery")}
                  style={[
                    styles.imageOption,
                    { backgroundColor: colors.background },
                  ]}
                >
                  <Text style={{ color: colors.text }}>
                    Choose from Gallery
                  </Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => setShowImageOptions(false)}
                  style={[
                    styles.imageOption,
                    { backgroundColor: colors.background },
                  ]}
                >
                  <Text style={{ color: colors.text }}>Cancel</Text>
                </Pressable>
              </View>
            ) : null}

            {imageError ? (
              <Text
                accessibilityRole="alert"
                style={[styles.imageError, { color: colors.danger }]}
              >
                {imageError}
              </Text>
            ) : null}
          </View>
        </View>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  thumbnail: {
    alignItems: "center",
    justifyContent: "center",
    overflow: "hidden",
    borderWidth: 1,
    borderRadius: 10,
  },
  thumbnailPlaceholder: {
    fontSize: 24,
    fontWeight: "600",
  },
  modalOverlay: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    backgroundColor: "rgba(0, 0, 0, 0.65)",
  },
  modalBackdrop: {
    position: "absolute",
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  },
  previewCard: {
    width: "100%",
    maxWidth: 340,
    padding: 16,
    borderRadius: 16,
  },
  previewHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  previewTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: "700",
  },
  previewActions: {
    flexDirection: "row",
    marginLeft: 8,
  },
  previewIconButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  previewIcon: {
    fontSize: 28,
    lineHeight: 32,
  },
  previewImage: {
    width: "100%",
    maxWidth: 240,
    maxHeight: 240,
    aspectRatio: 1,
    alignSelf: "center",
    borderRadius: 12,
  },
  emptyPreview: {
    width: "100%",
    maxWidth: 240,
    aspectRatio: 1,
    alignSelf: "center",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 12,
  },
  imageOptions: {
    gap: 8,
    marginTop: 12,
  },
  imageOption: {
    minHeight: 46,
    justifyContent: "center",
    paddingHorizontal: 14,
    borderRadius: 10,
  },
  imageError: {
    marginTop: 10,
  },
});

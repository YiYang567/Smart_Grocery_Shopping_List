import { Modal, Pressable, StyleSheet, Text, View } from "react-native";

import CustomButton from "./CustomButton";
import { useTheme } from "../context/themeContext";

type ConfirmDialogProps = {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
};

export function ConfirmDialog({
  visible,
  title,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const { colors } = useTheme();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={styles.backdrop}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={cancelLabel}
          onPress={onCancel}
          style={StyleSheet.absoluteFill}
        />
        <View
          accessibilityViewIsModal
          style={[styles.card, { backgroundColor: colors.card }]}
        >
          <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
          <Text style={[styles.message, { color: colors.mutedText }]}>
            {message}
          </Text>

          <View style={styles.actions}>
            <View style={styles.action}>
              <CustomButton
                title={cancelLabel}
                onPress={onCancel}
                style={[
                  styles.button,
                  { backgroundColor: colors.card, borderColor: colors.primary },
                ]}
                textStyle={{ color: colors.primary }}
              />
            </View>
            <View style={styles.action}>
              <CustomButton
                title={confirmLabel}
                onPress={onConfirm}
                style={[
                  styles.button,
                  { backgroundColor: colors.card, borderColor: colors.danger },
                ]}
                textStyle={{ color: colors.danger }}
              />
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
  },
  card: {
    width: "100%",
    maxWidth: 480,
    borderRadius: 16,
    padding: 24,
  },
  title: {
    fontSize: 22,
    fontWeight: "600",
    marginBottom: 10,
  },
  message: {
    fontSize: 16,
    marginBottom: 22,
  },
  actions: {
    flexDirection: "row",
    gap: 12,
  },
  action: {
    flex: 1,
  },
  button: {
    height: 64,
    borderWidth: 1,
    borderRadius: 12,
  },
});

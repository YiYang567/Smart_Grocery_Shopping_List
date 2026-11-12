
import {
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
  type StyleProp,
  type ViewStyle,
} from "react-native";

import { useTheme } from "../context/themeContext";

type AuthInputProps = TextInputProps & {
  label: string;
  containerStyle?: StyleProp<ViewStyle>;
};

export default function AuthInput({
  label,
  style,
  containerStyle,
  placeholderTextColor,
  ...inputProps
}: AuthInputProps) {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={[styles.label, { color: colors.text }]}>
        {label}
      </Text>

      <TextInput
        {...inputProps}
        style={[
          styles.input,
          {
            color: colors.text,
            borderColor: colors.mutedText,
          },
          style,
        ]}
        placeholderTextColor={
          placeholderTextColor ?? colors.mutedText
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginBottom: 18,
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
    fontSize: 16,
  },
});

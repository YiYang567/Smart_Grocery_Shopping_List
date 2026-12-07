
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
import { sharedStyles } from "../styles/sharedStyles";

type AuthInputProps = TextInputProps & {
  label: string;
  error?: string;
  containerStyle?: StyleProp<ViewStyle>;
};

export default function AuthInput({
  label,
  error,
  style,
  containerStyle,
  placeholderTextColor,
  ...inputProps
}: AuthInputProps) {
  const { colors } = useTheme();

  return (
    <View style={[styles.container, containerStyle]}>
      <Text style={[sharedStyles.formLabel, { color: colors.text }]}>
        {label}
      </Text>

      <TextInput
        {...inputProps}
        accessibilityLabel={label}
        accessibilityHint={error ? `Error: ${error}` : undefined}
        aria-invalid={!!error}
        style={[
          styles.input,
          {
            color: colors.text,
            borderColor: error ? colors.danger : colors.mutedText,
          },
          style,
        ]}
        placeholderTextColor={
          placeholderTextColor ?? colors.mutedText
        }
      />
      {error ? (
      <Text
        accessibilityRole="alert"
        style={[styles.errorText, { color: colors.danger }]}
      >
        {error}
      </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    marginBottom: 18,
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 14,
    fontSize: 16,
  },
  errorText: {
    fontSize: 13,
    marginTop: 5,
  },
});
